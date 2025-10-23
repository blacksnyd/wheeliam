<?php

namespace App\Repository;

use App\Entity\SpinHistory;
use App\Entity\User;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<SpinHistory>
 */
class SpinHistoryRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, SpinHistory::class);
    }

    /**
     * Get statistics for a specific user
     */
    public function getUserStats(User $user): array
    {
        // Total wins
        $totalWins = $this->createQueryBuilder('s')
            ->select('COUNT(s.id)')
            ->where('s.winner = :user')
            ->setParameter('user', $user)
            ->getQuery()
            ->getSingleScalarResult();

        // Total participations (appears in participants array)
        $allSpins = $this->createQueryBuilder('s')
            ->getQuery()
            ->getResult();

        $totalParticipations = 0;
        foreach ($allSpins as $spin) {
            $participants = $spin->getParticipants();
            if (in_array($user->getUsername(), $participants)) {
                $totalParticipations++;
            }
        }

        // Recent wins (last 10)
        $recentWins = $this->createQueryBuilder('s')
            ->where('s.winner = :user')
            ->setParameter('user', $user)
            ->orderBy('s.spunAt', 'DESC')
            ->setMaxResults(10)
            ->getQuery()
            ->getResult();

        $recentWinsData = array_map(function($spin) {
            return [
                'date' => $spin->getSpunAt()->format('Y-m-d H:i:s'),
                'groupName' => $spin->getGroupName(),
                'totalParticipants' => count($spin->getParticipants())
            ];
        }, $recentWins);

        // Win rate
        $winRate = $totalParticipations > 0 
            ? round(($totalWins / $totalParticipations) * 100, 2) 
            : 0;

        return [
            'totalWins' => (int)$totalWins,
            'totalParticipations' => $totalParticipations,
            'winRate' => $winRate,
            'recentWins' => $recentWinsData
        ];
    }
}


