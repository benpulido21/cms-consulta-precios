import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\StoreController::sync
 * @see app/Http/Controllers/StoreController.php:94
 * @route '/stores/{store}/force-sync'
 */
export const sync = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sync.url(args, options),
    method: 'post',
})

sync.definition = {
    methods: ["post"],
    url: '/stores/{store}/force-sync',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\StoreController::sync
 * @see app/Http/Controllers/StoreController.php:94
 * @route '/stores/{store}/force-sync'
 */
sync.url = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { store: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'ID' in args) {
            args = { store: args.ID }
        }
    
    if (Array.isArray(args)) {
        args = {
                    store: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        store: typeof args.store === 'object'
                ? args.store.ID
                : args.store,
                }

    return sync.definition.url
            .replace('{store}', parsedArgs.store.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StoreController::sync
 * @see app/Http/Controllers/StoreController.php:94
 * @route '/stores/{store}/force-sync'
 */
sync.post = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sync.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\StoreController::sync
 * @see app/Http/Controllers/StoreController.php:94
 * @route '/stores/{store}/force-sync'
 */
    const syncForm = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: sync.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\StoreController::sync
 * @see app/Http/Controllers/StoreController.php:94
 * @route '/stores/{store}/force-sync'
 */
        syncForm.post = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: sync.url(args, options),
            method: 'post',
        })
    
    sync.form = syncForm
/**
* @see \App\Http\Controllers\StoreController::token
 * @see app/Http/Controllers/StoreController.php:125
 * @route '/stores/{store}/force-token'
 */
export const token = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: token.url(args, options),
    method: 'post',
})

token.definition = {
    methods: ["post"],
    url: '/stores/{store}/force-token',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\StoreController::token
 * @see app/Http/Controllers/StoreController.php:125
 * @route '/stores/{store}/force-token'
 */
token.url = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { store: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'ID' in args) {
            args = { store: args.ID }
        }
    
    if (Array.isArray(args)) {
        args = {
                    store: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        store: typeof args.store === 'object'
                ? args.store.ID
                : args.store,
                }

    return token.definition.url
            .replace('{store}', parsedArgs.store.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StoreController::token
 * @see app/Http/Controllers/StoreController.php:125
 * @route '/stores/{store}/force-token'
 */
token.post = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: token.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\StoreController::token
 * @see app/Http/Controllers/StoreController.php:125
 * @route '/stores/{store}/force-token'
 */
    const tokenForm = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: token.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\StoreController::token
 * @see app/Http/Controllers/StoreController.php:125
 * @route '/stores/{store}/force-token'
 */
        tokenForm.post = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: token.url(args, options),
            method: 'post',
        })
    
    token.form = tokenForm
const force = {
    sync: Object.assign(sync, sync),
token: Object.assign(token, token),
}

export default force