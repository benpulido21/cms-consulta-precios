import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\CampaignHistoryController::history
 * @see app/Http/Controllers/CampaignHistoryController.php:19
 * @route '/history/campaigns'
 */
export const history = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: history.url(options),
    method: 'get',
})

history.definition = {
    methods: ["get","head"],
    url: '/history/campaigns',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CampaignHistoryController::history
 * @see app/Http/Controllers/CampaignHistoryController.php:19
 * @route '/history/campaigns'
 */
history.url = (options?: RouteQueryOptions) => {
    return history.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignHistoryController::history
 * @see app/Http/Controllers/CampaignHistoryController.php:19
 * @route '/history/campaigns'
 */
history.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: history.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CampaignHistoryController::history
 * @see app/Http/Controllers/CampaignHistoryController.php:19
 * @route '/history/campaigns'
 */
history.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: history.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CampaignHistoryController::history
 * @see app/Http/Controllers/CampaignHistoryController.php:19
 * @route '/history/campaigns'
 */
    const historyForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: history.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CampaignHistoryController::history
 * @see app/Http/Controllers/CampaignHistoryController.php:19
 * @route '/history/campaigns'
 */
        historyForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: history.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CampaignHistoryController::history
 * @see app/Http/Controllers/CampaignHistoryController.php:19
 * @route '/history/campaigns'
 */
        historyForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: history.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    history.form = historyForm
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
const campaignsHistory = {
    history: Object.assign(history, history),
show: Object.assign(show, show),
restore: Object.assign(restore, restore),
clone: Object.assign(clone, clone),
}

export default campaignsHistory