import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\NewsletterSignupController::store
* @see app/Http/Controllers/NewsletterSignupController.php:11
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
* @see app/Http/Controllers/NewsletterSignupController.php:11
* @route '/'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\NewsletterSignupController::store
* @see app/Http/Controllers/NewsletterSignupController.php:11
* @route '/'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\NewsletterSignupController::store
* @see app/Http/Controllers/NewsletterSignupController.php:11
* @route '/'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\NewsletterSignupController::store
* @see app/Http/Controllers/NewsletterSignupController.php:11
* @route '/'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

const NewsletterSignupController = { store }

export default NewsletterSignupController