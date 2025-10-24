<?php

namespace App\EventSubscriber;

use Symfony\Component\EventDispatcher\EventSubscriberInterface;
use Symfony\Component\HttpKernel\Event\RequestEvent;
use Symfony\Component\HttpKernel\KernelEvents;
use Symfony\Component\HttpFoundation\JsonResponse;

class ApiSecuritySubscriber implements EventSubscriberInterface
{
    private array $allowedOrigins = [
        'http://localhost:3000',
        'http://127.0.0.1:3000',
        'http://localhost:8000',
        'https://wheeliam.webatif.fr',
    ];

    public static function getSubscribedEvents(): array
    {
        return [
            KernelEvents::REQUEST => ['onKernelRequest', 10],
        ];
    }

    public function onKernelRequest(RequestEvent $event): void
    {
        $request = $event->getRequest();
        
        // Ne vérifier que les routes /api
        if (!str_starts_with($request->getPathInfo(), '/api')) {
            return;
        }

        // En développement (APP_ENV=dev), on autorise tout
        if ($_ENV['APP_ENV'] === 'dev') {
            return;
        }

        // Vérifier l'origine de la requête
        $origin = $request->headers->get('Origin');
        $referer = $request->headers->get('Referer');

        // Si requête OPTIONS (preflight CORS), laisser passer
        if ($request->getMethod() === 'OPTIONS') {
            return;
        }

        // Vérifier que l'origine est autorisée
        $isAllowed = false;
        
        if ($origin) {
            $isAllowed = in_array($origin, $this->allowedOrigins, true);
        } elseif ($referer) {
            // Si pas d'Origin, vérifier le Referer
            foreach ($this->allowedOrigins as $allowedOrigin) {
                if (str_starts_with($referer, $allowedOrigin)) {
                    $isAllowed = true;
                    break;
                }
            }
        }

        // Si la requête ne vient pas d'un domaine autorisé, bloquer
        if (!$isAllowed) {
            $event->setResponse(new JsonResponse([
                'error' => 'Access denied',
                'message' => 'Cette API n\'est accessible que depuis wheeliam.webatif.fr'
            ], 403));
        }
    }
}

