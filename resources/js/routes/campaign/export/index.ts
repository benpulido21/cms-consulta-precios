import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\CampaignController::list
 * @see app/Http/Controllers/CampaignController.php:270
 * @route '/campaigns/export'
 */
export const list = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: list.url(options),
    method: 'get',
})

list.definition = {
    methods: ["get","head"],
    url: '/campaigns/export',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CampaignController::list
 * @see app/Http/Controllers/CampaignController.php:270
 * @route '/campaigns/export'
 */
list.url = (options?: RouteQueryOptions) => {
    return list.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignController::list
 * @see app/Http/Controllers/CampaignController.php:270
 * @route '/campaigns/export'
 */
list.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: list.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CampaignController::list
 * @see app/Http/Controllers/CampaignController.php:270
 * @route '/campaigns/export'
 */
list.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: list.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CampaignController::list
 * @see app/Http/Controllers/CampaignController.php:270
 * @route '/campaigns/export'
 */
    const listForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: list.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CampaignController::list
 * @see app/Http/Controllers/CampaignController.php:270
 * @route '/campaigns/export'
 */
        listForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: list.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CampaignController::list
 * @see app/Http/Controllers/CampaignController.php:270
 * @route '/campaigns/export'
 */
        listForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: list.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    list.form = listForm
const exportMethod = {
    list: Object.assign(list, list),
}

export default exportMethod