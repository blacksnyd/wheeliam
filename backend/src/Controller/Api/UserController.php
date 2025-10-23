<?php

namespace App\Controller\Api;

use App\Repository\UserRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;

class UserController extends AbstractController
{
    #[Route('/api/users', name: 'api_users', methods: ['GET'])]
    public function users(UserRepository $repo): JsonResponse
    {
        $users = $repo->findAll();
        
        $usersData = array_map(function($user) {
            return [
                'id' => $user->getId(),
                'username' => $user->getUsername(),
                'probability' => $user->getProbability(),
            ];
        }, $users);
        
        return $this->json($usersData);
    }

    #[Route('/api/user', name: 'api_user', methods: ['GET'])]
    public function user(Request $request, UserRepository $userRepository): JsonResponse
    {
        $session = $request->getSession();
        $userId = $session->get('user_id');
        
        if (!$userId) {
            return $this->json(['error' => 'Not authenticated'], 401);
        }
        
        $user = $userRepository->find($userId);
        
        if (!$user) {
            return $this->json(['error' => 'User not found'], 404);
        }
        
        return $this->json([
            'id' => $user->getId(),
            'username' => $user->getUsername(),
            'roles' => $user->getRoles()
        ]);
    }
}
