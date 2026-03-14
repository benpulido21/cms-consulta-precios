import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\CampaignHistoryController::calendar
 * @see app/Http/Controllers/CampaignHistoryController.php:127
 * @route '/calendar'
 */
export const calendar = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: calendar.url(options),
    method: 'get',
})

calendar.definition = {
    methods: ["get","head"],
    url: '/calendar',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CampaignHistoryController::calendar
 * @see app/Http/Controllers/CampaignHistoryController.php:127
 * @route '/calendar'
 */
calendar.url = (options?: RouteQueryOptions) => {
    return calendar.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignHistoryController::calendar
 * @see app/Http/Controllers/CampaignHistoryController.php:127
 * @route '/calendar'
 */
calendar.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: calendar.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CampaignHistoryController::calendar
 * @see app/Http/Controllers/CampaignHistoryController.php:127
 * @route '/calendar'
 */
calendar.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: calendar.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CampaignHistoryController::calendar
 * @see app/Http/Controllers/CampaignHistoryController.php:127
 * @route '/calendar'
 */
    const calendarForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: calendar.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CampaignHistoryController::calendar
 * @see app/Http/Controllers/CampaignHistoryController.php:127
 * @route '/calendar'
 */
        calendarForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: calendar.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CampaignHistoryController::calendar
 * @see app/Http/Controllers/CampaignHistoryController.php:127
 * @route '/calendar'
 */
        calendarForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: calendar.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    calendar.form = calendarForm
/**
* @see \App\Http\Controllers\CampaignHistoryController::exportCalendar
 * @see app/Http/Controllers/CampaignHistoryController.php:174
 * @route '/campaigns/calendar/export'
 */
export const exportCalendar = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: exportCalendar.url(options),
    method: 'post',
})

exportCalendar.definition = {
    methods: ["post"],
    url: '/campaigns/calendar/export',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CampaignHistoryController::exportCalendar
 * @see app/Http/Controllers/CampaignHistoryController.php:174
 * @route '/campaigns/calendar/export'
 */
exportCalendar.url = (options?: RouteQueryOptions) => {
    return exportCalendar.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignHistoryController::exportCalendar
 * @see app/Http/Controllers/CampaignHistoryController.php:174
 * @route '/campaigns/calendar/export'
 */
exportCalendar.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: exportCalendar.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\CampaignHistoryController::exportCalendar
 * @see app/Http/Controllers/CampaignHistoryController.php:174
 * @route '/campaigns/calendar/export'
 */
    const exportCalendarForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: exportCalendar.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\CampaignHistoryController::exportCalendar
 * @see app/Http/Controllers/CampaignHistoryController.php:174
 * @route '/campaigns/calendar/export'
 */
        exportCalendarForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: exportCalendar.url(options),
            method: 'post',
        })
    
    exportCalendar.form = exportCalendarForm
/**
* @see \App\Http\Controllers\CampaignHistoryController::index
 * @see app/Http/Controllers/CampaignHistoryController.php:19
 * @route '/history/campaigns'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/history/campaigns',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CampaignHistoryController::index
 * @see app/Http/Controllers/CampaignHistoryController.php:19
 * @route '/history/campaigns'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignHistoryController::index
 * @see app/Http/Controllers/CampaignHistoryController.php:19
 * @route '/history/campaigns'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CampaignHistoryController::index
 * @see app/Http/Controllers/CampaignHistoryController.php:19
 * @route '/history/campaigns'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CampaignHistoryController::index
 * @see app/Http/Controllers/CampaignHistoryController.php:19
 * @route '/history/campaigns'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CampaignHistoryController::index
 * @see app/Http/Controllers/CampaignHistoryController.php:19
 * @route '/history/campaigns'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CampaignHistoryController::index
 * @see app/Http/Controllers/CampaignHistoryController.php:19
 * @route '/history/campaigns'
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
* @see \App\Http\Controllers\CampaignHistoryController::show
 * @see app/Http/Controllers/CampaignHistoryController.php:68
 * @route '/history/campaigns/{campaign}'
 */
export const show = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/history/campaigns/{campaign}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CampaignHistoryController::show
 * @see app/Http/Controllers/CampaignHistoryController.php:68
 * @route '/history/campaigns/{campaign}'
 */
show.url = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { campaign: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { campaign: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    campaign: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        campaign: typeof args.campaign === 'object'
                ? args.campaign.id
                : args.campaign,
                }

    return show.definition.url
            .replace('{campaign}', parsedArgs.campaign.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignHistoryController::show
 * @see app/Http/Controllers/CampaignHistoryController.php:68
 * @route '/history/campaigns/{campaign}'
 */
show.get = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CampaignHistoryController::show
 * @see app/Http/Controllers/CampaignHistoryController.php:68
 * @route '/history/campaigns/{campaign}'
 */
show.head = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CampaignHistoryController::show
 * @see app/Http/Controllers/CampaignHistoryController.php:68
 * @route '/history/campaigns/{campaign}'
 */
    const showForm = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CampaignHistoryController::show
 * @see app/Http/Controllers/CampaignHistoryController.php:68
 * @route '/history/campaigns/{campaign}'
 */
        showForm.get = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CampaignHistoryController::show
 * @see app/Http/Controllers/CampaignHistoryController.php:68
 * @route '/history/campaigns/{campaign}'
 */
        showForm.head = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
/**
* @see \App\Http\Controllers\CampaignHistoryController::restore
 * @see app/Http/Controllers/CampaignHistoryController.php:87
 * @route '/history/campaigns/{campaign}/restore'
 */
export const restore = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: restore.url(args, options),
    method: 'post',
})

restore.definition = {
    methods: ["post"],
    url: '/history/campaigns/{campaign}/restore',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CampaignHistoryController::restore
 * @see app/Http/Controllers/CampaignHistoryController.php:87
 * @route '/history/campaigns/{campaign}/restore'
 */
restore.url = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { campaign: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { campaign: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    campaign: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        campaign: typeof args.campaign === 'object'
                ? args.campaign.id
                : args.campaign,
                }

    return restore.definition.url
            .replace('{campaign}', parsedArgs.campaign.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignHistoryController::restore
 * @see app/Http/Controllers/CampaignHistoryController.php:87
 * @route '/history/campaigns/{campaign}/restore'
 */
restore.post = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: restore.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\CampaignHistoryController::restore
 * @see app/Http/Controllers/CampaignHistoryController.php:87
 * @route '/history/campaigns/{campaign}/restore'
 */
    const restoreForm = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: restore.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\CampaignHistoryController::restore
 * @see app/Http/Controllers/CampaignHistoryController.php:87
 * @route '/history/campaigns/{campaign}/restore'
 */
        restoreForm.post = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: restore.url(args, options),
            method: 'post',
        })
    
    restore.form = restoreForm
/**
* @see \App\Http\Controllers\CampaignHistoryController::clone
 * @see app/Http/Controllers/CampaignHistoryController.php:94
 * @route '/history/campaigns/{campaign}/clone'
 */
export const clone = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: clone.url(args, options),
    method: 'post',
})

clone.definition = {
    methods: ["post"],
    url: '/history/campaigns/{campaign}/clone',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CampaignHistoryController::clone
 * @see app/Http/Controllers/CampaignHistoryController.php:94
 * @route '/history/campaigns/{campaign}/clone'
 */
clone.url = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { campaign: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { campaign: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    campaign: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        campaign: typeof args.campaign === 'object'
                ? args.campaign.id
                : args.campaign,
                }

    return clone.definition.url
            .replace('{campaign}', parsedArgs.campaign.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignHistoryController::clone
 * @see app/Http/Controllers/CampaignHistoryController.php:94
 * @route '/history/campaigns/{campaign}/clone'
 */
clone.post = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: clone.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\CampaignHistoryController::clone
 * @see app/Http/Controllers/CampaignHistoryController.php:94
 * @route '/history/campaigns/{campaign}/clone'
 */
    const cloneForm = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: clone.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\CampaignHistoryController::clone
 * @see app/Http/Controllers/CampaignHistoryController.php:94
 * @route '/history/campaigns/{campaign}/clone'
 */
        cloneForm.post = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: clone.url(args, options),
            method: 'post',
        })
    
    clone.form = cloneForm
const CampaignHistoryController = { calendar, exportCalendar, index, show, restore, clone }

export default CampaignHistoryController