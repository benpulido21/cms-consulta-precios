import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\StoreController::update
 * @see app/Http/Controllers/StoreController.php:178
 * @route '/stores/{store}/update-placeholder'
 */
export const update = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})

update.definition = {
    methods: ["post"],
    url: '/stores/{store}/update-placeholder',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\StoreController::update
 * @see app/Http/Controllers/StoreController.php:178
 * @route '/stores/{store}/update-placeholder'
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
 * @see app/Http/Controllers/StoreController.php:178
 * @route '/stores/{store}/update-placeholder'
 */
update.post = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\StoreController::update
 * @see app/Http/Controllers/StoreController.php:178
 * @route '/stores/{store}/update-placeholder'
 */
    const updateForm = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\StoreController::update
 * @see app/Http/Controllers/StoreController.php:178
 * @route '/stores/{store}/update-placeholder'
 */
        updateForm.post = (args: { store: number | { ID: number } } | [store: number | { ID: number } ] | number | { ID: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, options),
            method: 'post',
        })
    
    update.form = updateForm
const placeholder = {
    update: Object.assign(update, update),
}

export default placeholder