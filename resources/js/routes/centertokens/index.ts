import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\CenterTokenController::index
 * @see app/Http/Controllers/CenterTokenController.php:25
 * @route '/centertokens'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/centertokens',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CenterTokenController::index
 * @see app/Http/Controllers/CenterTokenController.php:25
 * @route '/centertokens'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CenterTokenController::index
 * @see app/Http/Controllers/CenterTokenController.php:25
 * @route '/centertokens'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CenterTokenController::index
 * @see app/Http/Controllers/CenterTokenController.php:25
 * @route '/centertokens'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CenterTokenController::index
 * @see app/Http/Controllers/CenterTokenController.php:25
 * @route '/centertokens'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CenterTokenController::index
 * @see app/Http/Controllers/CenterTokenController.php:25
 * @route '/centertokens'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CenterTokenController::index
 * @see app/Http/Controllers/CenterTokenController.php:25
 * @route '/centertokens'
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
* @see \App\Http\Controllers\CenterTokenController::store
 * @see app/Http/Controllers/CenterTokenController.php:69
 * @route '/centertokens'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/centertokens',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CenterTokenController::store
 * @see app/Http/Controllers/CenterTokenController.php:69
 * @route '/centertokens'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CenterTokenController::store
 * @see app/Http/Controllers/CenterTokenController.php:69
 * @route '/centertokens'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\CenterTokenController::store
 * @see app/Http/Controllers/CenterTokenController.php:69
 * @route '/centertokens'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\CenterTokenController::store
 * @see app/Http/Controllers/CenterTokenController.php:69
 * @route '/centertokens'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\CenterTokenController::destroy
 * @see app/Http/Controllers/CenterTokenController.php:109
 * @route '/centertokens/{centertoken}'
 */
export const destroy = (args: { centertoken: number | { id: number } } | [centertoken: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/centertokens/{centertoken}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\CenterTokenController::destroy
 * @see app/Http/Controllers/CenterTokenController.php:109
 * @route '/centertokens/{centertoken}'
 */
destroy.url = (args: { centertoken: number | { id: number } } | [centertoken: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { centertoken: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { centertoken: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    centertoken: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        centertoken: typeof args.centertoken === 'object'
                ? args.centertoken.id
                : args.centertoken,
                }

    return destroy.definition.url
            .replace('{centertoken}', parsedArgs.centertoken.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CenterTokenController::destroy
 * @see app/Http/Controllers/CenterTokenController.php:109
 * @route '/centertokens/{centertoken}'
 */
destroy.delete = (args: { centertoken: number | { id: number } } | [centertoken: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\CenterTokenController::destroy
 * @see app/Http/Controllers/CenterTokenController.php:109
 * @route '/centertokens/{centertoken}'
 */
    const destroyForm = (args: { centertoken: number | { id: number } } | [centertoken: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\CenterTokenController::destroy
 * @see app/Http/Controllers/CenterTokenController.php:109
 * @route '/centertokens/{centertoken}'
 */
        destroyForm.delete = (args: { centertoken: number | { id: number } } | [centertoken: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const centertokens = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
destroy: Object.assign(destroy, destroy),
}

export default centertokens