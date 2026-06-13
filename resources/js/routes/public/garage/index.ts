import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\PublicGarageController::show
* @see app/Http/Controllers/PublicGarageController.php:49
* @route '/garage/{user}/vehicles/{vehicle}'
*/
export const show = (args: { user: string | number | { garage_slug: string | number }, vehicle: string | number } | [user: string | number | { garage_slug: string | number }, vehicle: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/garage/{user}/vehicles/{vehicle}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PublicGarageController::show
* @see app/Http/Controllers/PublicGarageController.php:49
* @route '/garage/{user}/vehicles/{vehicle}'
*/
show.url = (args: { user: string | number | { garage_slug: string | number }, vehicle: string | number } | [user: string | number | { garage_slug: string | number }, vehicle: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            user: args[0],
            vehicle: args[1],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        user: typeof args.user === 'object'
        ? args.user.garage_slug
        : args.user,
        vehicle: args.vehicle,
    }

    return show.definition.url
            .replace('{user}', parsedArgs.user.toString())
            .replace('{vehicle}', parsedArgs.vehicle.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PublicGarageController::show
* @see app/Http/Controllers/PublicGarageController.php:49
* @route '/garage/{user}/vehicles/{vehicle}'
*/
show.get = (args: { user: string | number | { garage_slug: string | number }, vehicle: string | number } | [user: string | number | { garage_slug: string | number }, vehicle: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PublicGarageController::show
* @see app/Http/Controllers/PublicGarageController.php:49
* @route '/garage/{user}/vehicles/{vehicle}'
*/
show.head = (args: { user: string | number | { garage_slug: string | number }, vehicle: string | number } | [user: string | number | { garage_slug: string | number }, vehicle: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\PublicGarageController::show
* @see app/Http/Controllers/PublicGarageController.php:49
* @route '/garage/{user}/vehicles/{vehicle}'
*/
const showForm = (args: { user: string | number | { garage_slug: string | number }, vehicle: string | number } | [user: string | number | { garage_slug: string | number }, vehicle: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PublicGarageController::show
* @see app/Http/Controllers/PublicGarageController.php:49
* @route '/garage/{user}/vehicles/{vehicle}'
*/
showForm.get = (args: { user: string | number | { garage_slug: string | number }, vehicle: string | number } | [user: string | number | { garage_slug: string | number }, vehicle: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PublicGarageController::show
* @see app/Http/Controllers/PublicGarageController.php:49
* @route '/garage/{user}/vehicles/{vehicle}'
*/
showForm.head = (args: { user: string | number | { garage_slug: string | number }, vehicle: string | number } | [user: string | number | { garage_slug: string | number }, vehicle: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show.form = showForm

/**
* @see \App\Http\Controllers\PublicGarageController::index
* @see app/Http/Controllers/PublicGarageController.php:11
* @route '/garage/{user}'
*/
export const index = (args: { user: string | number | { garage_slug: string | number } } | [user: string | number | { garage_slug: string | number } ] | string | number | { garage_slug: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/garage/{user}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PublicGarageController::index
* @see app/Http/Controllers/PublicGarageController.php:11
* @route '/garage/{user}'
*/
index.url = (args: { user: string | number | { garage_slug: string | number } } | [user: string | number | { garage_slug: string | number } ] | string | number | { garage_slug: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { user: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'garage_slug' in args) {
        args = { user: args.garage_slug }
    }

    if (Array.isArray(args)) {
        args = {
            user: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        user: typeof args.user === 'object'
        ? args.user.garage_slug
        : args.user,
    }

    return index.definition.url
            .replace('{user}', parsedArgs.user.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PublicGarageController::index
* @see app/Http/Controllers/PublicGarageController.php:11
* @route '/garage/{user}'
*/
index.get = (args: { user: string | number | { garage_slug: string | number } } | [user: string | number | { garage_slug: string | number } ] | string | number | { garage_slug: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PublicGarageController::index
* @see app/Http/Controllers/PublicGarageController.php:11
* @route '/garage/{user}'
*/
index.head = (args: { user: string | number | { garage_slug: string | number } } | [user: string | number | { garage_slug: string | number } ] | string | number | { garage_slug: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\PublicGarageController::index
* @see app/Http/Controllers/PublicGarageController.php:11
* @route '/garage/{user}'
*/
const indexForm = (args: { user: string | number | { garage_slug: string | number } } | [user: string | number | { garage_slug: string | number } ] | string | number | { garage_slug: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PublicGarageController::index
* @see app/Http/Controllers/PublicGarageController.php:11
* @route '/garage/{user}'
*/
indexForm.get = (args: { user: string | number | { garage_slug: string | number } } | [user: string | number | { garage_slug: string | number } ] | string | number | { garage_slug: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PublicGarageController::index
* @see app/Http/Controllers/PublicGarageController.php:11
* @route '/garage/{user}'
*/
indexForm.head = (args: { user: string | number | { garage_slug: string | number } } | [user: string | number | { garage_slug: string | number } ] | string | number | { garage_slug: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index.form = indexForm

const garage = {
    show: Object.assign(show, show),
    index: Object.assign(index, index),
}

export default garage