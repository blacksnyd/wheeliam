<?php

namespace App\Controller\Api;

use App\Repository\UserRepository;
use App\Repository\SpinHistoryRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/api/admin')]
class AdminController extends AbstractController
{
    private function checkAdmin(Request $request, UserRepository $userRepository): ?JsonResponse
    {
        $session = $request->getSession();
        $userId = $session->get('user_id');
        
        if (!$userId) {
            return new JsonResponse(['error' => 'Not authenticated'], 401);
        }
        
        $currentUser = $userRepository->find($userId);
        if (!$currentUser || !in_array('ROLE_ADMIN', $currentUser->getRoles())) {
            return new JsonResponse(['error' => 'Access denied'], 403);
        }
        
        return null; // Pas d'erreur
    }

    #[Route('/users', name: 'api_admin_users', methods: ['GET'])]
    public function getUsers(Request $request, UserRepository $userRepository): JsonResponse
    {
        if ($error = $this->checkAdmin($request, $userRepository)) {
            return $error;
        }
        
        $users = $userRepository->findAll();

        $usersData = array_map(function($user) {
            return [
                'id' => $user->getId(),
                'username' => $user->getUsername(),
                'roles' => $user->getRoles(),
                'probability' => $user->getProbability(),
            ];
        }, $users);

        return new JsonResponse($usersData);
    }

    #[Route('/users/{id}', name: 'api_admin_delete_user', methods: ['DELETE'])]
    public function deleteUser(
        int $id,
        Request $request,
        UserRepository $userRepository,
        EntityManagerInterface $em
    ): JsonResponse {
        if ($error = $this->checkAdmin($request, $userRepository)) {
            return $error;
        }
        
        $session = $request->getSession();
        $currentUserId = $session->get('user_id');
        
        $user = $userRepository->find($id);

        if (!$user) {
            return new JsonResponse(['error' => 'User not found'], 404);
        }

        if ($user->getId() === $currentUserId) {
            return new JsonResponse(['error' => 'Cannot delete yourself'], 400);
        }

        $em->remove($user);
        $em->flush();

        return new JsonResponse(['success' => true, 'message' => 'User deleted']);
    }

    #[Route('/users/{id}', name: 'api_admin_update_user', methods: ['PUT'])]
    public function updateUser(
        int $id,
        Request $request,
        UserRepository $userRepository,
        EntityManagerInterface $em
    ): JsonResponse {
        if ($error = $this->checkAdmin($request, $userRepository)) {
            return $error;
        }
        
        $user = $userRepository->find($id);

        if (!$user) {
            return new JsonResponse(['error' => 'User not found'], 404);
        }

        $data = json_decode($request->getContent(), true);
        $newRole = $data['role'] ?? null;

        if ($newRole !== null) {
            if (!in_array($newRole, ['ROLE_USER', 'ROLE_ADMIN'])) {
                return new JsonResponse(['error' => 'Invalid role'], 400);
            }

            if ($newRole === 'ROLE_ADMIN') {
                $user->setRoles(['ROLE_ADMIN', 'ROLE_USER']);
            } else {
                $user->setRoles(['ROLE_USER']);
            }
        }

        // Vérifier si 'probability' est présent dans les données (même si null)
        if (array_key_exists('probability', $data)) {
            $newProbability = $data['probability'];

            if ($newProbability === null) {
                // Mettre explicitement à null
                $user->setProbability(null);
            } else {
                if ($newProbability < 0 || $newProbability > 100) {
                    return new JsonResponse(['error' => 'Probability must be between 0 and 100'], 400);
                }
                $user->setProbability((int)$newProbability);
            }
        }

        $em->flush();

        return new JsonResponse([
            'success' => true,
            'user' => [
                'id' => $user->getId(),
                'username' => $user->getUsername(),
                'roles' => $user->getRoles(),
                'probability' => $user->getProbability(),
            ]
        ]);
    }

    #[Route('/stats', name: 'api_admin_stats', methods: ['GET'])]
    public function getStats(
        Request $request,
        UserRepository $userRepository,
        SpinHistoryRepository $spinHistoryRepository
    ): JsonResponse {
        if ($error = $this->checkAdmin($request, $userRepository)) {
            return $error;
        }
        
        $users = $userRepository->findAll();
        $totalUsers = count($users);

        // Statistiques des tirages
        $allSpins = $spinHistoryRepository->findAll();
        $totalSpins = count($allSpins);

        $avgProbability = 0;
        if ($totalUsers > 0) {
            $sumProbability = array_sum(array_map(fn($u) => $u->getProbability(), $users));
            $avgProbability = round($sumProbability / $totalUsers, 2);
        }

        $userWins = [];
        foreach ($users as $user) {
            $wins = $spinHistoryRepository->createQueryBuilder('s')
                ->select('COUNT(s.id)')
                ->where('s.winner = :user')
                ->setParameter('user', $user)
                ->getQuery()
                ->getSingleScalarResult();

            if ($wins > 0) {
                $userWins[] = [
                    'username' => $user->getUsername(),
                    'wins' => (int)$wins
                ];
            }
        }

        usort($userWins, fn($a, $b) => $b['wins'] - $a['wins']);
        $topWinners = array_slice($userWins, 0, 5);

        return new JsonResponse([
            'totalUsers' => $totalUsers,
            'totalSpins' => $totalSpins,
            'avgProbability' => $avgProbability,
            'topWinners' => $topWinners
        ]);
    }
}
