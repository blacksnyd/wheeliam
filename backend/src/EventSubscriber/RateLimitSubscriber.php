<?php

namespace App\EventSubscriber;

use Symfony\Component\EventDispatcher\EventSubscriberInterface;
use Symfony\Component\HttpKernel\Event\RequestEvent;
use Symfony\Component\HttpKernel\KernelEvents;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\RequestStack;

class RateLimitSubscriber implements EventSubscriberInterface
{
    private const MAX_REQUESTS = 100; // 100 requêtes max
    private const TIME_WINDOW = 60;   // Par minute
    
    private RequestStack $requestStack;
    private string $cacheDir;

    public function __construct(RequestStack $requestStack, string $cacheDir)
    {
        $this->requestStack = $requestStack;
        $this->cacheDir = $cacheDir;
    }

    public static function getSubscribedEvents(): array
    {
        return [
            KernelEvents::REQUEST => ['onKernelRequest', 5],
        ];
    }

    public function onKernelRequest(RequestEvent $event): void
    {
        $request = $event->getRequest();
        
        // Ne vérifier que les routes /api
        if (!str_starts_with($request->getPathInfo(), '/api')) {
            return;
        }

        // En développement, on désactive le rate limiting
        if ($_ENV['APP_ENV'] === 'dev') {
            return;
        }

        // Identifier l'utilisateur par IP
        $ip = $request->getClientIp();
        $key = 'rate_limit_' . md5($ip);
        $file = $this->cacheDir . '/' . $key;

        // Charger l'historique des requêtes
        $requests = [];
        if (file_exists($file)) {
            $requests = json_decode(file_get_contents($file), true) ?? [];
        }

        // Nettoyer les anciennes requêtes (hors de la fenêtre de temps)
        $now = time();
        $requests = array_filter($requests, fn($timestamp) => $timestamp > ($now - self::TIME_WINDOW));

        // Vérifier si la limite est atteinte
        if (count($requests) >= self::MAX_REQUESTS) {
            $event->setResponse(new JsonResponse([
                'error' => 'Too many requests',
                'message' => 'Trop de requêtes. Veuillez réessayer dans 1 minute.',
                'retry_after' => self::TIME_WINDOW
            ], 429));
            return;
        }

        // Ajouter la requête actuelle
        $requests[] = $now;
        file_put_contents($file, json_encode($requests));
    }
}

