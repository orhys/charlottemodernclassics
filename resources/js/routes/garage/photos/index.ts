import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\VehiclePhotoController::store
* @see app/Http/Controllers/VehiclePhotoController.php:13
* @route '/garage/vehicles/{vehicle}/photos'
*/
export const store = (args: { vehicle: string | number | { id: string | number } } | [vehicle: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/garage/vehicles/{vehicle}/photos',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\VehiclePhotoController::store
* @see app/Http/Controllers/VehiclePhotoController.php:13
* @route '/garage/vehicles/{vehicle}/photos'
*/
store.url = (args: { vehicle: string | number | { id: string | number } } | [vehicle: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vehicle: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { vehicle: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            vehicle: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        vehicle: typeof args.vehicle === 'object'
        ? args.vehicle.id
        : args.vehicle,
    }

    return store.definition.url
            .replace('{vehicle}', parsedArgs.vehicle.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\VehiclePhotoController::store
* @see app/Http/Controllers/VehiclePhotoController.php:13
* @route '/garage/vehicles/{vehicle}/photos'
*/
store.post = (args: { vehicle: string | number | { id: string | number } } | [vehicle: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\VehiclePhotoController::store
* @see app/Http/Controllers/VehiclePhotoController.php:13
* @route '/garage/vehicles/{vehicle}/photos'
*/
const storeForm = (args: { vehicle: string | number | { id: string | number } } | [vehicle: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\VehiclePhotoController::store
* @see app/Http/Controllers/VehiclePhotoController.php:13
* @route '/garage/vehicles/{vehicle}/photos'
*/
storeForm.post = (args: { vehicle: string | number | { id: string | number } } | [vehicle: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\VehiclePhotoController::primary
* @see app/Http/Controllers/VehiclePhotoController.php:87
* @route '/garage/vehicles/{vehicle}/photos/{photo}/primary'
*/
export const primary = (args: { vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } } | [vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: primary.url(args, options),
    method: 'post',
})

primary.definition = {
    methods: ["post"],
    url: '/garage/vehicles/{vehicle}/photos/{photo}/primary',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\VehiclePhotoController::primary
* @see app/Http/Controllers/VehiclePhotoController.php:87
* @route '/garage/vehicles/{vehicle}/photos/{photo}/primary'
*/
primary.url = (args: { vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } } | [vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            vehicle: args[0],
            photo: args[1],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        vehicle: typeof args.vehicle === 'object'
        ? args.vehicle.id
        : args.vehicle,
        photo: typeof args.photo === 'object'
        ? args.photo.id
        : args.photo,
    }

    return primary.definition.url
            .replace('{vehicle}', parsedArgs.vehicle.toString())
            .replace('{photo}', parsedArgs.photo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\VehiclePhotoController::primary
* @see app/Http/Controllers/VehiclePhotoController.php:87
* @route '/garage/vehicles/{vehicle}/photos/{photo}/primary'
*/
primary.post = (args: { vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } } | [vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: primary.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\VehiclePhotoController::primary
* @see app/Http/Controllers/VehiclePhotoController.php:87
* @route '/garage/vehicles/{vehicle}/photos/{photo}/primary'
*/
const primaryForm = (args: { vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } } | [vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: primary.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\VehiclePhotoController::primary
* @see app/Http/Controllers/VehiclePhotoController.php:87
* @route '/garage/vehicles/{vehicle}/photos/{photo}/primary'
*/
primaryForm.post = (args: { vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } } | [vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: primary.url(args, options),
    method: 'post',
})

primary.form = primaryForm

/**
* @see \App\Http\Controllers\VehiclePhotoController::destroy
* @see app/Http/Controllers/VehiclePhotoController.php:105
* @route '/garage/vehicles/{vehicle}/photos/{photo}'
*/
export const destroy = (args: { vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } } | [vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/garage/vehicles/{vehicle}/photos/{photo}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\VehiclePhotoController::destroy
* @see app/Http/Controllers/VehiclePhotoController.php:105
* @route '/garage/vehicles/{vehicle}/photos/{photo}'
*/
destroy.url = (args: { vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } } | [vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            vehicle: args[0],
            photo: args[1],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        vehicle: typeof args.vehicle === 'object'
        ? args.vehicle.id
        : args.vehicle,
        photo: typeof args.photo === 'object'
        ? args.photo.id
        : args.photo,
    }

    return destroy.definition.url
            .replace('{vehicle}', parsedArgs.vehicle.toString())
            .replace('{photo}', parsedArgs.photo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\VehiclePhotoController::destroy
* @see app/Http/Controllers/VehiclePhotoController.php:105
* @route '/garage/vehicles/{vehicle}/photos/{photo}'
*/
destroy.delete = (args: { vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } } | [vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\VehiclePhotoController::destroy
* @see app/Http/Controllers/VehiclePhotoController.php:105
* @route '/garage/vehicles/{vehicle}/photos/{photo}'
*/
const destroyForm = (args: { vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } } | [vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\VehiclePhotoController::destroy
* @see app/Http/Controllers/VehiclePhotoController.php:105
* @route '/garage/vehicles/{vehicle}/photos/{photo}'
*/
destroyForm.delete = (args: { vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } } | [vehicle: string | number | { id: string | number }, photo: string | number | { id: string | number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const photos = {
    store: Object.assign(store, store),
    primary: Object.assign(primary, primary),
    destroy: Object.assign(destroy, destroy),
}

export default photos