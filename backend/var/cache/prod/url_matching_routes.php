<?php

/**
 * This file has been auto-generated
 * by the Symfony Routing Component.
 */

return [
    false, // $matchHost
    [ // $staticRoutes
        '/api/admin/users' => [[['_route' => 'api_admin_users', '_controller' => 'App\\Controller\\Api\\AdminController::getUsers'], null, ['GET' => 0], null, false, false, null]],
        '/api/admin/stats' => [[['_route' => 'api_admin_stats', '_controller' => 'App\\Controller\\Api\\AdminController::getStats'], null, ['GET' => 0], null, false, false, null]],
        '/api/register' => [[['_route' => 'app_register', '_controller' => 'App\\Controller\\Api\\RegistrationController::register'], null, ['POST' => 0, 'OPTIONS' => 1], null, false, false, null]],
        '/api/login' => [[['_route' => 'app_login', '_controller' => 'App\\Controller\\Api\\SecurityController::login'], null, ['POST' => 0], null, false, false, null]],
        '/api/logout' => [[['_route' => 'api_logout', '_controller' => 'App\\Controller\\Api\\SecurityController::logout'], null, ['POST' => 0], null, false, false, null]],
        '/api/spin/save' => [[['_route' => 'api_spin_save', '_controller' => 'App\\Controller\\Api\\SpinController::saveSpin'], null, ['POST' => 0], null, false, false, null]],
        '/api/user/stats' => [[['_route' => 'api_user_stats', '_controller' => 'App\\Controller\\Api\\SpinController::getUserStats'], null, ['GET' => 0], null, false, false, null]],
        '/api/users/stats' => [[['_route' => 'api_all_users_stats', '_controller' => 'App\\Controller\\Api\\SpinController::getAllUsersStats'], null, ['GET' => 0], null, false, false, null]],
        '/api/users' => [[['_route' => 'api_users', '_controller' => 'App\\Controller\\Api\\UserController::users'], null, ['GET' => 0], null, false, false, null]],
        '/api/user' => [[['_route' => 'api_user', '_controller' => 'App\\Controller\\Api\\UserController::user'], null, ['GET' => 0], null, false, false, null]],
    ],
    [ // $regexpList
        0 => '{^(?'
                .'|/api/(?'
                    .'|admin/users/([^/]++)(?'
                        .'|(*:38)'
                    .')'
                    .'|user/([^/]++)/stats(*:65)'
                .')'
                .'|/(.*)(*:78)'
            .')/?$}sDu',
    ],
    [ // $dynamicRoutes
        38 => [
            [['_route' => 'api_admin_delete_user', '_controller' => 'App\\Controller\\Api\\AdminController::deleteUser'], ['id'], ['DELETE' => 0], null, false, true, null],
            [['_route' => 'api_admin_update_user', '_controller' => 'App\\Controller\\Api\\AdminController::updateUser'], ['id'], ['PUT' => 0], null, false, true, null],
        ],
        65 => [[['_route' => 'api_user_stats_by_id', '_controller' => 'App\\Controller\\Api\\SpinController::getUserStatsById'], ['id'], ['GET' => 0], null, false, false, null]],
        78 => [
            [['_route' => 'app_react', '_controller' => 'App\\Controller\\DefaultController::index'], ['reactRouting'], null, null, false, true, null],
            [null, null, null, null, false, false, 0],
        ],
    ],
    null, // $checkCondition
];
