<?php

namespace App\Controller\Api;

use App\Entity\SpinHistory;
use App\Repository\SpinHistoryRepository;
use App\Repository\UserRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/api')]
class SpinController extends AbstractController
{
    #[Route('/spin/save', name: 'api_spin_save', methods: ['POST'])]
    public function saveSpin(
        Request $request,
        EntityManagerInterface $em,
        UserRepository $userRepository
    ): JsonResponse {
        $data = json_decode($request->getContent(), true);

        $winnerUsername = $data['winner'] ?? null;
        $participants = $data['participants'] ?? [];
        $groupName = $data['groupName'] ?? null;

        if (!$winnerUsername) {
            return new JsonResponse(['error' => 'Winner is required'], 400);
        }

        $winner = $userRepository->findOneBy(['username' => $winnerUsername]);
        if (!$winner) {
            return new JsonResponse(['error' => 'Winner not found'], 404);
        }

        $spinHistory = new SpinHistory();
        $spinHistory->setWinner($winner);
        $spinHistory->setSpunAt(new \DateTime());
        $spinHistory->setParticipants($participants);
        $spinHistory->setGroupName($groupName);

        $em->persist($spinHistory);
        $em->flush();

        return new JsonResponse([
            'success' => true,
            'id' => $spinHistory->getId()
        ], 201);
    }

    #[Route('/user/stats', name: 'api_user_stats', methods: ['GET'])]
    public function getUserStats(
        Request $request,
        UserRepository $userRepository,
        SpinHistoryRepository $spinHistoryRepository
    ): JsonResponse {
        $session = $request->getSession();
        $userId = $session->get('user_id');

        if (!$userId) {
            return new JsonResponse(['error' => 'Not authenticated'], 401);
        }
        
        $user = $userRepository->find($userId);
        
        if (!$user) {
            return new JsonResponse(['error' => 'User not found'], 404);
        }

        $stats = $spinHistoryRepository->getUserStats($user);
        return new JsonResponse($stats);
    }

    #[Route('/users/stats', name: 'api_all_users_stats', methods: ['GET'])]
    public function getAllUsersStats(
        UserRepository $userRepository,
        SpinHistoryRepository $spinHistoryRepository
    ): JsonResponse {
        $users = $userRepository->findAll();
        $allStats = [];

        foreach ($users as $user) {
            $stats = $spinHistoryRepository->getUserStats($user);
            $allStats[] = [
                'userId' => $user->getId(),
                'username' => $user->getUsername(),
                'probability' => $user->getProbability(),
                'totalWins' => $stats['totalWins'] ?? 0,
                'totalParticipations' => $stats['totalParticipations'] ?? 0,
                'winRate' => $stats['winRate'] ?? 0,
                'lastWin' => $stats['lastWin'] ?? null,
            ];
        }

        return new JsonResponse($allStats);
    }

    #[Route('/user/{id}/stats', name: 'api_user_stats_by_id', methods: ['GET'])]
    public function getUserStatsById(
        int $id,
        UserRepository $userRepository,
        SpinHistoryRepository $spinHistoryRepository
    ): JsonResponse {
        $user = $userRepository->find($id);

        if (!$user) {
            return new JsonResponse(['error' => 'User not found'], 404);
        }

        $stats = $spinHistoryRepository->getUserStats($user);
        $stats['userId'] = $user->getId();
        $stats['username'] = $user->getUsername();
        $stats['probability'] = $user->getProbability();

        return new JsonResponse($stats);
    }
}
