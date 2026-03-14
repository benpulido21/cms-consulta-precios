import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\ThumbnailController::show
 * @see app/Http/Controllers/ThumbnailController.php:39
 * @route '/thumbnail/cdn/{thumbnail}'
 */
export const show = (args: { thumbnail: string | { id: string } } | [thumbnail: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/thumbnail/cdn/{thumbnail}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ThumbnailController::show
 * @see app/Http/Controllers/ThumbnailController.php:39
 * @route '/thumbnail/cdn/{thumbnail}'
 */
show.url = (args: { thumbnail: string | { id: string } } | [thumbnail: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { thumbnail: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { thumbnail: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    thumbnail: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        thumbnail: typeof args.thumbnail === 'object'
                ? args.thumbnail.id
                : args.thumbnail,
                }

    return show.definition.url
            .replace('{thumbnail}', parsedArgs.thumbnail.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ThumbnailController::show
 * @see app/Http/Controllers/ThumbnailController.php:39
 * @route '/thumbnail/cdn/{thumbnail}'
 */
show.get = (args: { thumbnail: string | { id: string } } | [thumbnail: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ThumbnailController::show
 * @see app/Http/Controllers/ThumbnailController.php:39
 * @route '/thumbnail/cdn/{thumbnail}'
 */
show.head = (args: { thumbnail: string | { id: string } } | [thumbnail: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ThumbnailController::show
 * @see app/Http/Controllers/ThumbnailController.php:39
 * @route '/thumbnail/cdn/{thumbnail}'
 */
    const showForm = (args: { thumbnail: string | { id: string } } | [thumbnail: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ThumbnailController::show
 * @see app/Http/Controllers/ThumbnailController.php:39
 * @route '/thumbnail/cdn/{thumbnail}'
 */
        showForm.get = (args: { thumbnail: string | { id: string } } | [thumbnail: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ThumbnailController::show
 * @see app/Http/Controllers/ThumbnailController.php:39
 * @route '/thumbnail/cdn/{thumbnail}'
 */
        showForm.head = (args: { thumbnail: string | { id: string } } | [thumbnail: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
const ThumbnailController = { show }

export default ThumbnailController