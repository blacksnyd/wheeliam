<?php

namespace App\Entity;

use App\Repository\SpinHistoryRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: SpinHistoryRepository::class)]
class SpinHistory
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\ManyToOne(targetEntity: User::class)]
    #[ORM\JoinColumn(nullable: false)]
    private ?User $winner = null;

    #[ORM\Column(type: Types::DATETIME_MUTABLE)]
    private ?\DateTimeInterface $spunAt = null;

    #[ORM\Column(type: Types::JSON)]
    private array $participants = [];

    #[ORM\Column(length: 255, nullable: true)]
    private ?string $groupName = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getWinner(): ?User
    {
        return $this->winner;
    }

    public function setWinner(?User $winner): static
    {
        $this->winner = $winner;

        return $this;
    }

    public function getSpunAt(): ?\DateTimeInterface
    {
        return $this->spunAt;
    }

    public function setSpunAt(\DateTimeInterface $spunAt): static
    {
        $this->spunAt = $spunAt;

        return $this;
    }

    public function getParticipants(): array
    {
        return $this->participants;
    }

    public function setParticipants(array $participants): static
    {
        $this->participants = $participants;

        return $this;
    }

    public function getGroupName(): ?string
    {
        return $this->groupName;
    }

    public function setGroupName(?string $groupName): static
    {
        $this->groupName = $groupName;

        return $this;
    }
}


