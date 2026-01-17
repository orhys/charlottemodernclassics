<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PublicGarageController extends Controller
{
    public function index(Request $request, User $user)
    {
        abort_unless($user->garage_is_public, 404);

        $vehicles = $user->vehicles()
            ->with(['photos' => fn ($q) => $q->orderBy('sort_order')])
            ->latest()
            ->get();

        $viewerId  = $request->user()?->id;        // null if guest
        $canUpdate = $viewerId && $viewerId === $user->id;

        return Inertia::render('garage/public-index', [
            'owner' => [
                'id' => $user->id,
                'name' => $user->name,
                'garage_slug' => $user->garage_slug,
                'garage_is_public' => (bool) $user->garage_is_public,
            ],
            'vehicles' => $vehicles->map(function ($v) {
                $primary = $v->photos->firstWhere('is_primary', true) ?? $v->photos->first();

                return [
                    'id' => $v->id,
                    'year' => $v->year,
                    'make' => $v->make,
                    'model' => $v->model,
                    'nickname' => $v->nickname,
                    'status' => $v->status,
                    'primary_photo_url' => $v->primary_photo_url ?? optional($primary)->image_url,
                ];
            })->values(),
            'can' => [
                'update' => (bool) $canUpdate,
            ],
        ]);
    }

    public function show(Request $request, User $user, string $vehicle)
    {
        abort_unless($user->garage_is_public, 404);

        $vehicleModel = $user->vehicles()
            ->with(['photos' => fn ($q) => $q->orderBy('sort_order')])
            ->findOrFail($vehicle);

        $primaryPhoto = $vehicleModel->photos->firstWhere('is_primary', true)
            ?? $vehicleModel->photos->first();

        $heroPhotoUrl = $vehicleModel->primary_photo_url
            ?? optional($primaryPhoto)->image_url;

        $viewerId  = $request->user()?->id; // null if guest
        $canUpdate = $viewerId && $viewerId === $user->id;

        return Inertia::render('garage/public-show', [
            'owner' => [
                'id' => $user->id,
                'name' => $user->name,
                'garage_slug' => $user->garage_slug,
            ],
            'vehicle' => [
                'id' => $vehicleModel->id,
                'year' => $vehicleModel->year,
                'make' => $vehicleModel->make,
                'model' => $vehicleModel->model,
                'trim' => $vehicleModel->trim,
                'nickname' => $vehicleModel->nickname,
                'status' => $vehicleModel->status,
                'mileage' => $vehicleModel->mileage,
                'purchase_date' => optional($vehicleModel->purchase_date)->toDateString(),
                'primary_photo_url' => $vehicleModel->primary_photo_url,
                'notes' => $vehicleModel->notes,
                'hero_photo_url' => $heroPhotoUrl,
                'user_id' => $vehicleModel->user_id,
            ],
            'photos' => $vehicleModel->photos->map(fn ($p) => [
                'id' => $p->id,
                'image_url' => $p->image_url,
                'caption' => $p->caption,
                'sort_order' => $p->sort_order,
                'is_primary' => (bool) $p->is_primary,
            ])->values(),
            'can' => [
                'update' => (bool) $canUpdate,
            ],
        ]);
    }
}
