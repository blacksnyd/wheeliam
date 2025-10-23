<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20251021110138 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TABLE spin_history (id INT AUTO_INCREMENT NOT NULL, winner_id INT NOT NULL, spun_at DATETIME NOT NULL, participants JSON NOT NULL, group_name VARCHAR(255) DEFAULT NULL, INDEX IDX_59A0FC4B5DFCD4B8 (winner_id), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB');
        $this->addSql('ALTER TABLE spin_history ADD CONSTRAINT FK_59A0FC4B5DFCD4B8 FOREIGN KEY (winner_id) REFERENCES user (id)');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE spin_history DROP FOREIGN KEY FK_59A0FC4B5DFCD4B8');
        $this->addSql('DROP TABLE spin_history');
    }
}
