import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\StoreController::update
 * @see app/Http/Controllers/StoreController.php:75
 * @route '/stores/{store}/update-sync-url'
 */
export const update = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})

update.definition = {
    methods: ["post"],
    url: '/stores/{store}/update-sync-url',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\StoreController::update
 * @see app/Http/Controllers/StoreController.php:75
 * @route '/stores/{store}/update-sync-url'
 */
update.url = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions) => {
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

    return update.definition.url
            .replace('{store}', parsedArgs.store.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StoreController::update
 * @see app/Http/Controllers/StoreController.php:75
 * @route '/stores/{store}/update-sync-url'
 */
update.post = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\StoreController::update
 * @see app/Http/Controllers/StoreController.php:75
 * @route '/stores/{store}/update-sync-url'
 */
    const updateForm = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\StoreController::update
 * @see app/Http/Controllers/StoreController.php:75
 * @route '/stores/{store}/update-sync-url'
 */
        updateForm.post = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, options),
            method: 'post',
        })
    
    update.form = updateForm
const url = {
    update: Object.assign(update, update),
}

export default url