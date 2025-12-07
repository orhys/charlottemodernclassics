import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\NewsletterSignupController::store
* @see app/Http/Controllers/NewsletterSignupController.php:12
* @route '/'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\NewsletterSignupController::store
* @see app/Http/Controllers/NewsletterSignupController.php:12
* @route '/'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\NewsletterSignupController::store
* @see app/Http/Controllers/NewsletterSignupController.php:12
* @route '/'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\NewsletterSignupController::store
* @see app/Http/Controllers/NewsletterSignupController.php:12
* @route '/'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\NewsletterSignupController::store
* @see app/Http/Controllers/NewsletterSignupController.php:12
* @route '/'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\NewsletterUnsubscribeController::__invoke
* @see app/Http/Controllers/NewsletterUnsubscribeController.php:11
* @route '/unsubscribe/{token}'
*/
export const unsubscribe = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: unsubscribe.url(args, options),
    method: 'get',
})

unsubscribe.definition = {
    methods: ["get","head"],
    url: '/unsubscribe/{token}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\NewsletterUnsubscribeController::__invoke
* @see app/Http/Controllers/NewsletterUnsubscribeController.php:11
* @route '/unsubscribe/{token}'
*/
unsubscribe.url = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { token: args }
    }

    if (Array.isArray(args)) {
        args = {
            token: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        token: args.token,
    }

    return unsubscribe.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\NewsletterUnsubscribeController::__invoke
* @see app/Http/Controllers/NewsletterUnsubscribeController.php:11
* @route '/unsubscribe/{token}'
*/
unsubscribe.get = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: unsubscribe.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\NewsletterUnsubscribeController::__invoke
* @see app/Http/Controllers/NewsletterUnsubscribeController.php:11
* @route '/unsubscribe/{token}'
*/
unsubscribe.head = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: unsubscribe.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\NewsletterUnsubscribeController::__invoke
* @see app/Http/Controllers/NewsletterUnsubscribeController.php:11
* @route '/unsubscribe/{token}'
*/
const unsubscribeForm = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: unsubscribe.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\NewsletterUnsubscribeController::__invoke
* @see app/Http/Controllers/NewsletterUnsubscribeController.php:11
* @route '/unsubscribe/{token}'
*/
unsubscribeForm.get = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: unsubscribe.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\NewsletterUnsubscribeController::__invoke
* @see app/Http/Controllers/NewsletterUnsubscribeController.php:11
* @route '/unsubscribe/{token}'
*/
unsubscribeForm.head = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: unsubscribe.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

unsubscribe.form = unsubscribeForm

const newsletter = {
    store: Object.assign(store, store),
    unsubscribe: Object.assign(unsubscribe, unsubscribe),
}

export default newsletter