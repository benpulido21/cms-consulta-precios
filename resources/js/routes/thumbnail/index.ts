import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\ThumbnailController::cdn
 * @see app/Http/Controllers/ThumbnailController.php:39
 * @route '/thumbnail/cdn/{thumbnail}'
 */
export const cdn = (args: { thumbnail: string | { id: string } } | [thumbnail: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: cdn.url(args, options),
    method: 'get',
})

cdn.definition = {
    methods: ["get","head"],
    url: '/thumbnail/cdn/{thumbnail}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ThumbnailController::cdn
 * @see app/Http/Controllers/ThumbnailController.php:39
 * @route '/thumbnail/cdn/{thumbnail}'
 */
cdn.url = (args: { thumbnail: string | { id: string } } | [thumbnail: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return cdn.definition.url
            .replace('{thumbnail}', parsedArgs.thumbnail.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ThumbnailController::cdn
 * @see app/Http/Controllers/ThumbnailController.php:39
 * @route '/thumbnail/cdn/{thumbnail}'
 */
cdn.get = (args: { thumbnail: string | { id: string } } | [thumbnail: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: cdn.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ThumbnailController::cdn
 * @see app/Http/Controllers/ThumbnailController.php:39
 * @route '/thumbnail/cdn/{thumbnail}'
 */
cdn.head = (args: { thumbnail: string | { id: string } } | [thumbnail: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: cdn.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ThumbnailController::cdn
 * @see app/Http/Controllers/ThumbnailController.php:39
 * @route '/thumbnail/cdn/{thumbnail}'
 */
    const cdnForm = (args: { thumbnail: string | { id: string } } | [thumbnail: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: cdn.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ThumbnailController::cdn
 * @see app/Http/Controllers/ThumbnailController.php:39
 * @route '/thumbnail/cdn/{thumbnail}'
 */
        cdnForm.get = (args: { thumbnail: string | { id: string } } | [thumbnail: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: cdn.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ThumbnailController::cdn
 * @see app/Http/Controllers/ThumbnailController.php:39
 * @route '/thumbnail/cdn/{thumbnail}'
 */
        cdnForm.head = (args: { thumbnail: string | { id: string } } | [thumbnail: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: cdn.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    cdn.form = cdnForm
const thumbnail = {
    cdn: Object.assign(cdn, cdn),
}

export default thumbnail