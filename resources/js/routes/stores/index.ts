import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import force from './force'
import sync from './sync'
import placeholder from './placeholder'
/**
* @see \App\Http\Controllers\StoreController::index
 * @see app/Http/Controllers/StoreController.php:27
 * @route '/stores'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/stores',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StoreController::index
 * @see app/Http/Controllers/StoreController.php:27
 * @route '/stores'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StoreController::index
 * @see app/Http/Controllers/StoreController.php:27
 * @route '/stores'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StoreController::index
 * @see app/Http/Controllers/StoreController.php:27
 * @route '/stores'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\StoreController::index
 * @see app/Http/Controllers/StoreController.php:27
 * @route '/stores'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\StoreController::index
 * @see app/Http/Controllers/StoreController.php:27
 * @route '/stores'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\StoreController::index
 * @see app/Http/Controllers/StoreController.php:27
 * @route '/stores'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
const stores = {
    index: Object.assign(index, index),
force: Object.assign(force, force),
sync: Object.assign(sync, sync),
placeholder: Object.assign(placeholder, placeholder),
}

export default stores