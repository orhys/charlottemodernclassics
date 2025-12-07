import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\NewsletterUnsubscribeController::__invoke
* @see app/Http/Controllers/NewsletterUnsubscribeController.php:10
* @route '/unsubscribe/{token}'
*/
const NewsletterUnsubscribeController = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: NewsletterUnsubscribeController.url(args, options),
    method: 'get',
})

NewsletterUnsubscribeController.definition = {
    methods: ["get","head"],
    url: '/unsubscribe/{token}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\NewsletterUnsubscribeController::__invoke
* @see app/Http/Controllers/NewsletterUnsubscribeController.php:10
* @route '/unsubscribe/{token}'
*/
NewsletterUnsubscribeController.url = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return NewsletterUnsubscribeController.definition.url
            .replace('{token}', parsedArgs.token.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\NewsletterUnsubscribeController::__invoke
* @see app/Http/Controllers/NewsletterUnsubscribeController.php:10
* @route '/unsubscribe/{token}'
*/
NewsletterUnsubscribeController.get = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: NewsletterUnsubscribeController.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\NewsletterUnsubscribeController::__invoke
* @see app/Http/Controllers/NewsletterUnsubscribeController.php:10
* @route '/unsubscribe/{token}'
*/
NewsletterUnsubscribeController.head = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: NewsletterUnsubscribeController.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\NewsletterUnsubscribeController::__invoke
* @see app/Http/Controllers/NewsletterUnsubscribeController.php:10
* @route '/unsubscribe/{token}'
*/
const NewsletterUnsubscribeControllerForm = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: NewsletterUnsubscribeController.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\NewsletterUnsubscribeController::__invoke
* @see app/Http/Controllers/NewsletterUnsubscribeController.php:10
* @route '/unsubscribe/{token}'
*/
NewsletterUnsubscribeControllerForm.get = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: NewsletterUnsubscribeController.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\NewsletterUnsubscribeController::__invoke
* @see app/Http/Controllers/NewsletterUnsubscribeController.php:10
* @route '/unsubscribe/{token}'
*/
NewsletterUnsubscribeControllerForm.head = (args: { token: string | number } | [token: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: NewsletterUnsubscribeController.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

NewsletterUnsubscribeController.form = NewsletterUnsubscribeControllerForm

export default NewsletterUnsubscribeController