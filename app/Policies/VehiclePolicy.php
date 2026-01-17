<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Vehicle;

class VehiclePolicy
{
    public function view(?User $viewer, Vehicle $vehicle): bool
    {
        // Public garage → anyone can view
        if ($vehicle->user->garage_is_public) {
            return true;
        }

        // Private garage → only owner
        return $viewer && $viewer->id === $vehicle->user_id;
    }

    public function update(User $user, Vehicle $vehicle): bool
    {
        return $user->id === $vehicle->user_id;
    }

    public function delete(User $user, Vehicle $vehicle): bool
    {
        return $user->id === $vehicle->user_id;
    }
}
