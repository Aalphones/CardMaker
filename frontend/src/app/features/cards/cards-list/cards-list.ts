import { Dialog } from '@angular/cdk/dialog';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';

import { CardRenderSource } from '../../../shared/canvas/card-render-source.service';
import { CardRenderer } from '../../../shared/canvas/card-renderer.service';
import { PreviewImageLoader } from '../../../shared/canvas/preview-image-loader';
import { PRINT_WIDTH_PX } from '../../../shared/canvas/rendering/print';
import { ConfirmDialog } from '../../../shared/components/confirm-dialog/confirm-dialog';
import { cardFileName } from '../../../shared/services/card-file-name';
import { downloadBlob } from '../../../shared/services/download-file';
import { Notification } from '../../../shared/services/notification';
import { CardSummary } from '../../../store/cards/cards.actions';
import { CardsFacade } from '../../../store/cards/cards.facade';
import {
  PRINT_ITEM_MAX_QUANTITY,
  PrintItem,
} from '../../../store/print-project/print-project.actions';
import { PrintProjectFacade } from '../../../store/print-project/print-project.facade';
import { TemplatesFacade } from '../../../store/templates/templates.facade';

const DOWNLOAD_FAILED_MESSAGE = 'Das Bild konnte nicht erzeugt werden.';

type TemplateFilter = 'all' | number;
type SortMode = 'recent' | 'name' | 'template';
type ViewMode = 'grid' | 'table';

interface TemplateChip {
  id: TemplateFilter;
  label: string;
  count: number;
}

const cardCountPluralRules = new Intl.PluralRules('de');

@Component({
  selector: 'app-cards-list',
  imports: [RouterLink, DatePipe, CdkMenuTrigger, CdkMenu, CdkMenuItem],
  templateUrl: './cards-list.html',
  styleUrl: './cards-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardsList {
  private readonly dialog = inject(Dialog);
  private readonly previewImages = inject(PreviewImageLoader);
  private readonly cardRenderSource = inject(CardRenderSource);
  private readonly cardRenderer = inject(CardRenderer);
  private readonly notification = inject(Notification);
  protected readonly cards = inject(CardsFacade);
  protected readonly templates = inject(TemplatesFacade);
  protected readonly printProject = inject(PrintProjectFacade);
  protected readonly printMaxQuantity = PRINT_ITEM_MAX_QUANTITY;

  protected readonly searchTerm = signal('');
  protected readonly templateFilter = signal<TemplateFilter>('all');
  protected readonly sortMode = signal<SortMode>('recent');
  protected readonly view = signal<ViewMode>('grid');

  /** Karten, deren Bild gerade erzeugt wird — pro Karte, damit ein Export nicht die ganze Liste sperrt. */
  private readonly downloadingCardIds = signal<ReadonlySet<number>>(new Set());

  /** Nur von der Suche gefiltert — die Chips zählen darauf, sonst sprängen die Zahlen mit dem Template-Filter. */
  private readonly searchFiltered = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const items = this.cards.summaries();

    return items.filter((item: CardSummary) => term === '' || item.name.toLowerCase().includes(term));
  });

  protected readonly templateChips = computed<TemplateChip[]>(() => {
    const items = this.searchFiltered();
    const activeId = this.templateFilter();
    const usedTemplateChips: TemplateChip[] = [];

    for (const template of this.templates.summaries()) {
      const count = items.filter((item: CardSummary) => item.templateId === template.id).length;

      if (count > 0 || template.id === activeId) {
        usedTemplateChips.push({ id: template.id, label: template.name, count });
      }
    }

    return [{ id: 'all', label: 'Alle', count: items.length }, ...usedTemplateChips];
  });

  protected readonly filteredItems = computed(() => {
    const templateId = this.templateFilter();
    const items = this.searchFiltered().filter(
      (item: CardSummary) => templateId === 'all' || item.templateId === templateId,
    );

    return this.sortItems(items);
  });

  constructor() {
    this.cards.ensureLoaded();
    this.templates.ensureLoaded();
    this.printProject.ensureLoaded();

    effect(() => {
      for (const item of this.cards.summaries()) {
        if (item.previewUpdatedAt !== null) {
          this.previewImages.load('cards', item.id, item.previewUpdatedAt);
        }
      }
    });
  }

  onSearchInput(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  onSortChange(event: Event): void {
    this.sortMode.set((event.target as HTMLSelectElement).value as SortMode);
  }

  selectTemplateChip(id: TemplateFilter): void {
    this.templateFilter.set(id);
  }

  toggleView(): void {
    this.view.set(this.view() === 'grid' ? 'table' : 'grid');
  }

  protected previewUrl(item: CardSummary): string | null {
    if (item.previewUpdatedAt === null) {
      return null;
    }

    return this.previewImages.imageUrl('cards', item.id, item.previewUpdatedAt);
  }

  cardCountLabel(count: number): string {
    const category = cardCountPluralRules.select(count);
    return category === 'one' ? '1 Karte' : `${count} Karten`;
  }

  duplicate(item: CardSummary): void {
    this.cards.duplicate(item.id);
  }

  protected isDownloading(item: CardSummary): boolean {
    return this.downloadingCardIds().has(item.id);
  }

  protected printQuantity(item: CardSummary): number {
    return (
      this.printProject.items().find((entry: PrintItem) => entry.cardId === item.id)?.quantity ?? 0
    );
  }

  protected printLabel(item: CardSummary): string {
    return this.printQuantity(item) > 0 ? 'Im Druckprojekt +1' : 'Drucken';
  }

  /** Backend deckelt die Anzahl je Position — der Knopf zählt darüber hinaus nicht weiter. */
  protected addToPrint(item: CardSummary): void {
    if (this.printQuantity(item) >= PRINT_ITEM_MAX_QUANTITY) {
      return;
    }

    this.printProject.addItem(item.id);
  }

  /** Rendert die gespeicherte Karte in Druckauflösung, ohne den Editor zu öffnen (Phase 3). */
  protected async download(item: CardSummary): Promise<void> {
    if (this.isDownloading(item)) {
      return;
    }

    this.setDownloading(item.id, true);

    try {
      const input = await this.cardRenderSource.inputForCard(item.id);
      const result = await this.cardRenderer.render(input, PRINT_WIDTH_PX);

      downloadBlob(result.image, cardFileName(item.name));

      if (result.missing.length > 0) {
        this.notification.show(
          `Fertig — aber diese Bilder fehlen im Bild: ${result.missing.join(', ')}.`,
          'info',
        );
      }
    } catch {
      this.notification.show(DOWNLOAD_FAILED_MESSAGE, 'error');
    } finally {
      this.setDownloading(item.id, false);
    }
  }

  private setDownloading(cardId: number, value: boolean): void {
    this.downloadingCardIds.update((current: ReadonlySet<number>) => {
      const next = new Set(current);

      if (value) {
        next.add(cardId);
      } else {
        next.delete(cardId);
      }

      return next;
    });
  }

  async remove(item: CardSummary): Promise<void> {
    const dialogRef = this.dialog.open<boolean>(ConfirmDialog, {
      data: {
        title: 'Karte löschen',
        message: `Karte „${item.name}" wirklich löschen?`,
      },
    });

    const confirmed = await firstValueFrom(dialogRef.closed);

    if (confirmed) {
      this.cards.remove(item.id);
    }
  }

  private sortItems(items: CardSummary[]): CardSummary[] {
    const sorted = [...items];

    switch (this.sortMode()) {
      case 'name':
        sorted.sort((a: CardSummary, b: CardSummary) => a.name.localeCompare(b.name, 'de'));
        break;
      case 'template':
        sorted.sort(
          (a: CardSummary, b: CardSummary) =>
            a.templateName.localeCompare(b.templateName, 'de') ||
            b.updatedAt.localeCompare(a.updatedAt),
        );
        break;
      case 'recent':
      default:
        sorted.sort((a: CardSummary, b: CardSummary) => b.updatedAt.localeCompare(a.updatedAt));
        break;
    }

    return sorted;
  }
}
