import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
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
/**
* @see \App\Http\Controllers\StoreController::forceSync
 * @see app/Http/Controllers/StoreController.php:94
 * @route '/stores/{store}/force-sync'
 */
export const forceSync = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: forceSync.url(args, options),
    method: 'post',
})

forceSync.definition = {
    methods: ["post"],
    url: '/stores/{store}/force-sync',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\StoreController::forceSync
 * @see app/Http/Controllers/StoreController.php:94
 * @route '/stores/{store}/force-sync'
 */
forceSync.url = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions) => {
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

    return forceSync.definition.url
            .replace('{store}', parsedArgs.store.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StoreController::forceSync
 * @see app/Http/Controllers/StoreController.php:94
 * @route '/stores/{store}/force-sync'
 */
forceSync.post = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: forceSync.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\StoreController::forceSync
 * @see app/Http/Controllers/StoreController.php:94
 * @route '/stores/{store}/force-sync'
 */
    const forceSyncForm = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: forceSync.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\StoreController::forceSync
 * @see app/Http/Controllers/StoreController.php:94
 * @route '/stores/{store}/force-sync'
 */
        forceSyncForm.post = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: forceSync.url(args, options),
            method: 'post',
        })
    
    forceSync.form = forceSyncForm
/**
* @see \App\Http\Controllers\StoreController::forceToken
 * @see app/Http/Controllers/StoreController.php:125
 * @route '/stores/{store}/force-token'
 */
export const forceToken = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: forceToken.url(args, options),
    method: 'post',
})

forceToken.definition = {
    methods: ["post"],
    url: '/stores/{store}/force-token',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\StoreController::forceToken
 * @see app/Http/Controllers/StoreController.php:125
 * @route '/stores/{store}/force-token'
 */
forceToken.url = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions) => {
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

    return forceToken.definition.url
            .replace('{store}', parsedArgs.store.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StoreController::forceToken
 * @see app/Http/Controllers/StoreController.php:125
 * @route '/stores/{store}/force-token'
 */
forceToken.post = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: forceToken.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\StoreController::forceToken
 * @see app/Http/Controllers/StoreController.php:125
 * @route '/stores/{store}/force-token'
 */
    const forceTokenForm = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: forceToken.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\StoreController::forceToken
 * @see app/Http/Controllers/StoreController.php:125
 * @route '/stores/{store}/force-token'
 */
        forceTokenForm.post = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: forceToken.url(args, options),
            method: 'post',
        })
    
    forceToken.form = forceTokenForm
/**
* @see \App\Http\Controllers\StoreController::updateSyncUrl
 * @see app/Http/Controllers/StoreController.php:75
 * @route '/stores/{store}/update-sync-url'
 */
export const updateSyncUrl = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateSyncUrl.url(args, options),
    method: 'post',
})

updateSyncUrl.definition = {
    methods: ["post"],
    url: '/stores/{store}/update-sync-url',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\StoreController::updateSyncUrl
 * @see app/Http/Controllers/StoreController.php:75
 * @route '/stores/{store}/update-sync-url'
 */
updateSyncUrl.url = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions) => {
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

    return updateSyncUrl.definition.url
            .replace('{store}', parsedArgs.store.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StoreController::updateSyncUrl
 * @see app/Http/Controllers/StoreController.php:75
 * @route '/stores/{store}/update-sync-url'
 */
updateSyncUrl.post = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateSyncUrl.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\StoreController::updateSyncUrl
 * @see app/Http/Controllers/StoreController.php:75
 * @route '/stores/{store}/update-sync-url'
 */
    const updateSyncUrlForm = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateSyncUrl.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\StoreController::updateSyncUrl
 * @see app/Http/Controllers/StoreController.php:75
 * @route '/stores/{store}/update-sync-url'
 */
        updateSyncUrlForm.post = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateSyncUrl.url(args, options),
            method: 'post',
        })
    
    updateSyncUrl.form = updateSyncUrlForm
/**
* @see \App\Http\Controllers\StoreController::updatePlaceholder
 * @see app/Http/Controllers/StoreController.php:178
 * @route '/stores/{store}/update-placeholder'
 */
export const updatePlaceholder = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updatePlaceholder.url(args, options),
    method: 'post',
})

updatePlaceholder.definition = {
    methods: ["post"],
    url: '/stores/{store}/update-placeholder',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\StoreController::updatePlaceholder
 * @see app/Http/Controllers/StoreController.php:178
 * @route '/stores/{store}/update-placeholder'
 */
updatePlaceholder.url = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions) => {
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

    return updatePlaceholder.definition.url
            .replace('{store}', parsedArgs.store.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StoreController::updatePlaceholder
 * @see app/Http/Controllers/StoreController.php:178
 * @route '/stores/{store}/update-placeholder'
 */
updatePlaceholder.post = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updatePlaceholder.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\StoreController::updatePlaceholder
 * @see app/Http/Controllers/StoreController.php:178
 * @route '/stores/{store}/update-placeholder'
 */
    const updatePlaceholderForm = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updatePlaceholder.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\StoreController::updatePlaceholder
 * @see app/Http/Controllers/StoreController.php:178
 * @route '/stores/{store}/update-placeholder'
 */
        updatePlaceholderForm.post = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updatePlaceholder.url(args, options),
            method: 'post',
        })
    
    updatePlaceholder.form = updatePlaceholderForm
const StoreController = { index, forceSync, forceToken, updateSyncUrl, updatePlaceholder }

export default StoreController