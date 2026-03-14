import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\CampaignController::activate
 * @see app/Http/Controllers/CampaignController.php:223
 * @route '/campaign/activate/{campaign}'
 */
export const activate = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: activate.url(args, options),
    method: 'get',
})

activate.definition = {
    methods: ["get","head"],
    url: '/campaign/activate/{campaign}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CampaignController::activate
 * @see app/Http/Controllers/CampaignController.php:223
 * @route '/campaign/activate/{campaign}'
 */
activate.url = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return activate.definition.url
            .replace('{campaign}', parsedArgs.campaign.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignController::activate
 * @see app/Http/Controllers/CampaignController.php:223
 * @route '/campaign/activate/{campaign}'
 */
activate.get = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: activate.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CampaignController::activate
 * @see app/Http/Controllers/CampaignController.php:223
 * @route '/campaign/activate/{campaign}'
 */
activate.head = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: activate.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CampaignController::activate
 * @see app/Http/Controllers/CampaignController.php:223
 * @route '/campaign/activate/{campaign}'
 */
    const activateForm = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: activate.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CampaignController::activate
 * @see app/Http/Controllers/CampaignController.php:223
 * @route '/campaign/activate/{campaign}'
 */
        activateForm.get = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: activate.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CampaignController::activate
 * @see app/Http/Controllers/CampaignController.php:223
 * @route '/campaign/activate/{campaign}'
 */
        activateForm.head = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: activate.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    activate.form = activateForm
/**
* @see \App\Http\Controllers\CampaignController::cancel
 * @see app/Http/Controllers/CampaignController.php:240
 * @route '/campaign/cancel/{campaign}'
 */
export const cancel = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: cancel.url(args, options),
    method: 'get',
})

cancel.definition = {
    methods: ["get","head"],
    url: '/campaign/cancel/{campaign}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CampaignController::cancel
 * @see app/Http/Controllers/CampaignController.php:240
 * @route '/campaign/cancel/{campaign}'
 */
cancel.url = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return cancel.definition.url
            .replace('{campaign}', parsedArgs.campaign.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignController::cancel
 * @see app/Http/Controllers/CampaignController.php:240
 * @route '/campaign/cancel/{campaign}'
 */
cancel.get = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: cancel.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CampaignController::cancel
 * @see app/Http/Controllers/CampaignController.php:240
 * @route '/campaign/cancel/{campaign}'
 */
cancel.head = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: cancel.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CampaignController::cancel
 * @see app/Http/Controllers/CampaignController.php:240
 * @route '/campaign/cancel/{campaign}'
 */
    const cancelForm = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: cancel.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CampaignController::cancel
 * @see app/Http/Controllers/CampaignController.php:240
 * @route '/campaign/cancel/{campaign}'
 */
        cancelForm.get = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: cancel.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CampaignController::cancel
 * @see app/Http/Controllers/CampaignController.php:240
 * @route '/campaign/cancel/{campaign}'
 */
        cancelForm.head = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: cancel.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    cancel.form = cancelForm
/**
* @see \App\Http\Controllers\CampaignController::report
 * @see app/Http/Controllers/CampaignController.php:261
 * @route '/campaigns/report'
 */
export const report = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: report.url(options),
    method: 'get',
})

report.definition = {
    methods: ["get","head"],
    url: '/campaigns/report',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CampaignController::report
 * @see app/Http/Controllers/CampaignController.php:261
 * @route '/campaigns/report'
 */
report.url = (options?: RouteQueryOptions) => {
    return report.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignController::report
 * @see app/Http/Controllers/CampaignController.php:261
 * @route '/campaigns/report'
 */
report.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: report.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CampaignController::report
 * @see app/Http/Controllers/CampaignController.php:261
 * @route '/campaigns/report'
 */
report.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: report.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CampaignController::report
 * @see app/Http/Controllers/CampaignController.php:261
 * @route '/campaigns/report'
 */
    const reportForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: report.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CampaignController::report
 * @see app/Http/Controllers/CampaignController.php:261
 * @route '/campaigns/report'
 */
        reportForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: report.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CampaignController::report
 * @see app/Http/Controllers/CampaignController.php:261
 * @route '/campaigns/report'
 */
        reportForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: report.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    report.form = reportForm
/**
* @see \App\Http\Controllers\CampaignController::exportMethod
 * @see app/Http/Controllers/CampaignController.php:270
 * @route '/campaigns/export'
 */
export const exportMethod = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportMethod.url(options),
    method: 'get',
})

exportMethod.definition = {
    methods: ["get","head"],
    url: '/campaigns/export',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CampaignController::exportMethod
 * @see app/Http/Controllers/CampaignController.php:270
 * @route '/campaigns/export'
 */
exportMethod.url = (options?: RouteQueryOptions) => {
    return exportMethod.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignController::exportMethod
 * @see app/Http/Controllers/CampaignController.php:270
 * @route '/campaigns/export'
 */
exportMethod.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportMethod.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CampaignController::exportMethod
 * @see app/Http/Controllers/CampaignController.php:270
 * @route '/campaigns/export'
 */
exportMethod.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportMethod.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CampaignController::exportMethod
 * @see app/Http/Controllers/CampaignController.php:270
 * @route '/campaigns/export'
 */
    const exportMethodForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportMethod.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CampaignController::exportMethod
 * @see app/Http/Controllers/CampaignController.php:270
 * @route '/campaigns/export'
 */
        exportMethodForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportMethod.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CampaignController::exportMethod
 * @see app/Http/Controllers/CampaignController.php:270
 * @route '/campaigns/export'
 */
        exportMethodForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportMethod.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    exportMethod.form = exportMethodForm
/**
* @see \App\Http\Controllers\CampaignController::exportDetail
 * @see app/Http/Controllers/CampaignController.php:291
 * @route '/campaigns/{campaign}/export-detail'
 */
export const exportDetail = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportDetail.url(args, options),
    method: 'get',
})

exportDetail.definition = {
    methods: ["get","head"],
    url: '/campaigns/{campaign}/export-detail',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CampaignController::exportDetail
 * @see app/Http/Controllers/CampaignController.php:291
 * @route '/campaigns/{campaign}/export-detail'
 */
exportDetail.url = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return exportDetail.definition.url
            .replace('{campaign}', parsedArgs.campaign.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignController::exportDetail
 * @see app/Http/Controllers/CampaignController.php:291
 * @route '/campaigns/{campaign}/export-detail'
 */
exportDetail.get = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportDetail.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CampaignController::exportDetail
 * @see app/Http/Controllers/CampaignController.php:291
 * @route '/campaigns/{campaign}/export-detail'
 */
exportDetail.head = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportDetail.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CampaignController::exportDetail
 * @see app/Http/Controllers/CampaignController.php:291
 * @route '/campaigns/{campaign}/export-detail'
 */
    const exportDetailForm = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportDetail.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CampaignController::exportDetail
 * @see app/Http/Controllers/CampaignController.php:291
 * @route '/campaigns/{campaign}/export-detail'
 */
        exportDetailForm.get = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportDetail.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CampaignController::exportDetail
 * @see app/Http/Controllers/CampaignController.php:291
 * @route '/campaigns/{campaign}/export-detail'
 */
        exportDetailForm.head = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportDetail.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    exportDetail.form = exportDetailForm
/**
* @see \App\Http\Controllers\CampaignController::index
 * @see app/Http/Controllers/CampaignController.php:49
 * @route '/campaign'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/campaign',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CampaignController::index
 * @see app/Http/Controllers/CampaignController.php:49
 * @route '/campaign'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignController::index
 * @see app/Http/Controllers/CampaignController.php:49
 * @route '/campaign'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CampaignController::index
 * @see app/Http/Controllers/CampaignController.php:49
 * @route '/campaign'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CampaignController::index
 * @see app/Http/Controllers/CampaignController.php:49
 * @route '/campaign'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CampaignController::index
 * @see app/Http/Controllers/CampaignController.php:49
 * @route '/campaign'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CampaignController::index
 * @see app/Http/Controllers/CampaignController.php:49
 * @route '/campaign'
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
* @see \App\Http\Controllers\CampaignController::create
 * @see app/Http/Controllers/CampaignController.php:75
 * @route '/campaign/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/campaign/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CampaignController::create
 * @see app/Http/Controllers/CampaignController.php:75
 * @route '/campaign/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignController::create
 * @see app/Http/Controllers/CampaignController.php:75
 * @route '/campaign/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CampaignController::create
 * @see app/Http/Controllers/CampaignController.php:75
 * @route '/campaign/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CampaignController::create
 * @see app/Http/Controllers/CampaignController.php:75
 * @route '/campaign/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CampaignController::create
 * @see app/Http/Controllers/CampaignController.php:75
 * @route '/campaign/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CampaignController::create
 * @see app/Http/Controllers/CampaignController.php:75
 * @route '/campaign/create'
 */
        createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    create.form = createForm
/**
* @see \App\Http\Controllers\CampaignController::store
 * @see app/Http/Controllers/CampaignController.php:95
 * @route '/campaign'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/campaign',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CampaignController::store
 * @see app/Http/Controllers/CampaignController.php:95
 * @route '/campaign'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignController::store
 * @see app/Http/Controllers/CampaignController.php:95
 * @route '/campaign'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\CampaignController::store
 * @see app/Http/Controllers/CampaignController.php:95
 * @route '/campaign'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\CampaignController::store
 * @see app/Http/Controllers/CampaignController.php:95
 * @route '/campaign'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\CampaignController::show
 * @see app/Http/Controllers/CampaignController.php:112
 * @route '/campaign/{campaign}'
 */
export const show = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/campaign/{campaign}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CampaignController::show
 * @see app/Http/Controllers/CampaignController.php:112
 * @route '/campaign/{campaign}'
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
* @see \App\Http\Controllers\CampaignController::show
 * @see app/Http/Controllers/CampaignController.php:112
 * @route '/campaign/{campaign}'
 */
show.get = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CampaignController::show
 * @see app/Http/Controllers/CampaignController.php:112
 * @route '/campaign/{campaign}'
 */
show.head = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CampaignController::show
 * @see app/Http/Controllers/CampaignController.php:112
 * @route '/campaign/{campaign}'
 */
    const showForm = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CampaignController::show
 * @see app/Http/Controllers/CampaignController.php:112
 * @route '/campaign/{campaign}'
 */
        showForm.get = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CampaignController::show
 * @see app/Http/Controllers/CampaignController.php:112
 * @route '/campaign/{campaign}'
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
* @see \App\Http\Controllers\CampaignController::edit
 * @see app/Http/Controllers/CampaignController.php:129
 * @route '/campaign/{campaign}/edit'
 */
export const edit = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/campaign/{campaign}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CampaignController::edit
 * @see app/Http/Controllers/CampaignController.php:129
 * @route '/campaign/{campaign}/edit'
 */
edit.url = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return edit.definition.url
            .replace('{campaign}', parsedArgs.campaign.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignController::edit
 * @see app/Http/Controllers/CampaignController.php:129
 * @route '/campaign/{campaign}/edit'
 */
edit.get = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CampaignController::edit
 * @see app/Http/Controllers/CampaignController.php:129
 * @route '/campaign/{campaign}/edit'
 */
edit.head = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CampaignController::edit
 * @see app/Http/Controllers/CampaignController.php:129
 * @route '/campaign/{campaign}/edit'
 */
    const editForm = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CampaignController::edit
 * @see app/Http/Controllers/CampaignController.php:129
 * @route '/campaign/{campaign}/edit'
 */
        editForm.get = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CampaignController::edit
 * @see app/Http/Controllers/CampaignController.php:129
 * @route '/campaign/{campaign}/edit'
 */
        editForm.head = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    edit.form = editForm
/**
* @see \App\Http\Controllers\CampaignController::update
 * @see app/Http/Controllers/CampaignController.php:167
 * @route '/campaign/{campaign}'
 */
export const update = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/campaign/{campaign}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\CampaignController::update
 * @see app/Http/Controllers/CampaignController.php:167
 * @route '/campaign/{campaign}'
 */
update.url = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return update.definition.url
            .replace('{campaign}', parsedArgs.campaign.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignController::update
 * @see app/Http/Controllers/CampaignController.php:167
 * @route '/campaign/{campaign}'
 */
update.put = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\CampaignController::update
 * @see app/Http/Controllers/CampaignController.php:167
 * @route '/campaign/{campaign}'
 */
update.patch = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\CampaignController::update
 * @see app/Http/Controllers/CampaignController.php:167
 * @route '/campaign/{campaign}'
 */
    const updateForm = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\CampaignController::update
 * @see app/Http/Controllers/CampaignController.php:167
 * @route '/campaign/{campaign}'
 */
        updateForm.put = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\CampaignController::update
 * @see app/Http/Controllers/CampaignController.php:167
 * @route '/campaign/{campaign}'
 */
        updateForm.patch = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\CampaignController::destroy
 * @see app/Http/Controllers/CampaignController.php:185
 * @route '/campaign/{campaign}'
 */
export const destroy = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/campaign/{campaign}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\CampaignController::destroy
 * @see app/Http/Controllers/CampaignController.php:185
 * @route '/campaign/{campaign}'
 */
destroy.url = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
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

    return destroy.definition.url
            .replace('{campaign}', parsedArgs.campaign.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CampaignController::destroy
 * @see app/Http/Controllers/CampaignController.php:185
 * @route '/campaign/{campaign}'
 */
destroy.delete = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\CampaignController::destroy
 * @see app/Http/Controllers/CampaignController.php:185
 * @route '/campaign/{campaign}'
 */
    const destroyForm = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\CampaignController::destroy
 * @see app/Http/Controllers/CampaignController.php:185
 * @route '/campaign/{campaign}'
 */
        destroyForm.delete = (args: { campaign: string | { id: string } } | [campaign: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const CampaignController = { activate, cancel, report, exportMethod, exportDetail, index, create, store, show, edit, update, destroy, export: exportMethod }

export default CampaignController