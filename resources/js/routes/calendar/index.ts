import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\CampaignHistoryController::show
 * @see app/Http/Controllers/CampaignHistoryController.php:127
 * @route '/calendar'
 */
export const show = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/calendar',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CampaignHistoryController::show
 * @see app/Http/Controllers/CampaignHistoryController.php:127
 * @route '/calendar'
 */
show.url = (options?: RouteQueryOptions) => {
    return show.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignHistoryController::show
 * @see app/Http/Controllers/CampaignHistoryController.php:127
 * @route '/calendar'
 */
show.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CampaignHistoryController::show
 * @see app/Http/Controllers/CampaignHistoryController.php:127
 * @route '/calendar'
 */
show.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CampaignHistoryController::show
 * @see app/Http/Controllers/CampaignHistoryController.php:127
 * @route '/calendar'
 */
    const showForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CampaignHistoryController::show
 * @see app/Http/Controllers/CampaignHistoryController.php:127
 * @route '/calendar'
 */
        showForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CampaignHistoryController::show
 * @see app/Http/Controllers/CampaignHistoryController.php:127
 * @route '/calendar'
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
const calendar = {
    show: Object.assign(show, show),
}

export default calendar