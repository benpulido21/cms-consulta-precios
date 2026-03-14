import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\CenterSnapshotController::show
 * @see app/Http/Controllers/CenterSnapshotController.php:21
 * @route '/api/centers/snapshots'
 */
export const show = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/api/centers/snapshots',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CenterSnapshotController::show
 * @see app/Http/Controllers/CenterSnapshotController.php:21
 * @route '/api/centers/snapshots'
 */
show.url = (options?: RouteQueryOptions) => {
    return show.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CenterSnapshotController::show
 * @see app/Http/Controllers/CenterSnapshotController.php:21
 * @route '/api/centers/snapshots'
 */
show.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CenterSnapshotController::show
 * @see app/Http/Controllers/CenterSnapshotController.php:21
 * @route '/api/centers/snapshots'
 */
show.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CenterSnapshotController::show
 * @see app/Http/Controllers/CenterSnapshotController.php:21
 * @route '/api/centers/snapshots'
 */
    const showForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CenterSnapshotController::show
 * @see app/Http/Controllers/CenterSnapshotController.php:21
 * @route '/api/centers/snapshots'
 */
        showForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CenterSnapshotController::show
 * @see app/Http/Controllers/CenterSnapshotController.php:21
 * @route '/api/centers/snapshots'
 */
        showForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
/**
* @see \App\Http\Controllers\CenterSnapshotController::health
 * @see app/Http/Controllers/CenterSnapshotController.php:53
 * @route '/api/center/health'
 */
export const health = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: health.url(options),
    method: 'post',
})

health.definition = {
    methods: ["post"],
    url: '/api/center/health',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CenterSnapshotController::health
 * @see app/Http/Controllers/CenterSnapshotController.php:53
 * @route '/api/center/health'
 */
health.url = (options?: RouteQueryOptions) => {
    return health.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CenterSnapshotController::health
 * @see app/Http/Controllers/CenterSnapshotController.php:53
 * @route '/api/center/health'
 */
health.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: health.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\CenterSnapshotController::health
 * @see app/Http/Controllers/CenterSnapshotController.php:53
 * @route '/api/center/health'
 */
    const healthForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: health.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\CenterSnapshotController::health
 * @see app/Http/Controllers/CenterSnapshotController.php:53
 * @route '/api/center/health'
 */
        healthForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: health.url(options),
            method: 'post',
        })
    
    health.form = healthForm
/**
* @see \App\Http\Controllers\CenterSnapshotController::download
 * @see app/Http/Controllers/CenterSnapshotController.php:151
 * @route '/api/media/{media}'
 */
export const download = (args: { media: string | { id: string } } | [media: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: download.url(args, options),
    method: 'get',
})

download.definition = {
    methods: ["get","head"],
    url: '/api/media/{media}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CenterSnapshotController::download
 * @see app/Http/Controllers/CenterSnapshotController.php:151
 * @route '/api/media/{media}'
 */
download.url = (args: { media: string | { id: string } } | [media: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { media: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { media: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    media: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        media: typeof args.media === 'object'
                ? args.media.id
                : args.media,
                }

    return download.definition.url
            .replace('{media}', parsedArgs.media.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CenterSnapshotController::download
 * @see app/Http/Controllers/CenterSnapshotController.php:151
 * @route '/api/media/{media}'
 */
download.get = (args: { media: string | { id: string } } | [media: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: download.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CenterSnapshotController::download
 * @see app/Http/Controllers/CenterSnapshotController.php:151
 * @route '/api/media/{media}'
 */
download.head = (args: { media: string | { id: string } } | [media: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: download.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CenterSnapshotController::download
 * @see app/Http/Controllers/CenterSnapshotController.php:151
 * @route '/api/media/{media}'
 */
    const downloadForm = (args: { media: string | { id: string } } | [media: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: download.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CenterSnapshotController::download
 * @see app/Http/Controllers/CenterSnapshotController.php:151
 * @route '/api/media/{media}'
 */
        downloadForm.get = (args: { media: string | { id: string } } | [media: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: download.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CenterSnapshotController::download
 * @see app/Http/Controllers/CenterSnapshotController.php:151
 * @route '/api/media/{media}'
 */
        downloadForm.head = (args: { media: string | { id: string } } | [media: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: download.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    download.form = downloadForm
const CenterSnapshotController = { show, health, download }

export default CenterSnapshotController