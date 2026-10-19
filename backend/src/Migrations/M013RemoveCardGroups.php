<?php

declare(strict_types=1);

namespace App\Migrations;

use PDO;

final class M013RemoveCardGroups
{
    public function up(PDO $pdo): void
    {
        // Reihenfolge einhalten: Fremdschlüssel vor Index, beides vor der Spalte, die Spalte vor der Tabelle.
        $pdo->exec('ALTER TABLE cards DROP FOREIGN KEY fk_cards_card_group_id');
        $pdo->exec('ALTER TABLE cards DROP INDEX idx_cards_card_group_id');
        $pdo->exec('ALTER TABLE cards DROP COLUMN card_group_id');
        $pdo->exec('DROP TABLE card_groups');
    }
}
