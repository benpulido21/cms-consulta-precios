import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\CampaignHistoryController::exportMethod
 * @see app/Http/Controllers/CampaignHistoryController.php:174
 * @route '/campaigns/calendar/export'
 */
export const exportMethod = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: exportMethod.url(options),
    method: 'post',
})

exportMethod.definition = {
    methods: ["post"],
    url: '/campaigns/calendar/export',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CampaignHistoryController::exportMethod
 * @see app/Http/Controllers/CampaignHistoryController.php:174
 * @route '/campaigns/calendar/export'
 */
exportMethod.url = (options?: RouteQueryOptions) => {
    return exportMethod.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignHistoryController::exportMethod
 * @see app/Http/Controllers/CampaignHistoryController.php:174
 * @route '/campaigns/calendar/export'
 */
exportMethod.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: exportMethod.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\CampaignHistoryController::exportMethod
 * @see app/Http/Controllers/CampaignHistoryController.php:174
 * @route '/campaigns/calendar/export'
 */
    const exportMethodForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: exportMethod.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\CampaignHistoryController::exportMethod
 * @see app/Http/Controllers/CampaignHistoryController.php:174
 * @route '/campaigns/calendar/export'
 */
        exportMethodForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: exportMethod.url(options),
            method: 'post',
        })
    
    exportMethod.form = exportMethodForm
const calendar = {
    export: Object.assign(exportMethod, exportMethod),
}

export default calendar