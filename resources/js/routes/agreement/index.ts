import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\AgreementController::index
 * @see app/Http/Controllers/AgreementController.php:34
 * @route '/agreement'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/agreement',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AgreementController::index
 * @see app/Http/Controllers/AgreementController.php:34
 * @route '/agreement'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AgreementController::index
 * @see app/Http/Controllers/AgreementController.php:34
 * @route '/agreement'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AgreementController::index
 * @see app/Http/Controllers/AgreementController.php:34
 * @route '/agreement'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\AgreementController::index
 * @see app/Http/Controllers/AgreementController.php:34
 * @route '/agreement'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\AgreementController::index
 * @see app/Http/Controllers/AgreementController.php:34
 * @route '/agreement'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\AgreementController::index
 * @see app/Http/Controllers/AgreementController.php:34
 * @route '/agreement'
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
* @see \App\Http\Controllers\AgreementController::create
 * @see app/Http/Controllers/AgreementController.php:57
 * @route '/agreement/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/agreement/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AgreementController::create
 * @see app/Http/Controllers/AgreementController.php:57
 * @route '/agreement/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AgreementController::create
 * @see app/Http/Controllers/AgreementController.php:57
 * @route '/agreement/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AgreementController::create
 * @see app/Http/Controllers/AgreementController.php:57
 * @route '/agreement/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\AgreementController::create
 * @see app/Http/Controllers/AgreementController.php:57
 * @route '/agreement/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\AgreementController::create
 * @see app/Http/Controllers/AgreementController.php:57
 * @route '/agreement/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\AgreementController::create
 * @see app/Http/Controllers/AgreementController.php:57
 * @route '/agreement/create'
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
* @see \App\Http\Controllers\AgreementController::store
 * @see app/Http/Controllers/AgreementController.php:76
 * @route '/agreement'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/agreement',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AgreementController::store
 * @see app/Http/Controllers/AgreementController.php:76
 * @route '/agreement'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AgreementController::store
 * @see app/Http/Controllers/AgreementController.php:76
 * @route '/agreement'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\AgreementController::store
 * @see app/Http/Controllers/AgreementController.php:76
 * @route '/agreement'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\AgreementController::store
 * @see app/Http/Controllers/AgreementController.php:76
 * @route '/agreement'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\AgreementController::show
 * @see app/Http/Controllers/AgreementController.php:93
 * @route '/agreement/{agreement}'
 */
export const show = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/agreement/{agreement}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AgreementController::show
 * @see app/Http/Controllers/AgreementController.php:93
 * @route '/agreement/{agreement}'
 */
show.url = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { agreement: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { agreement: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    agreement: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        agreement: typeof args.agreement === 'object'
                ? args.agreement.id
                : args.agreement,
                }

    return show.definition.url
            .replace('{agreement}', parsedArgs.agreement.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AgreementController::show
 * @see app/Http/Controllers/AgreementController.php:93
 * @route '/agreement/{agreement}'
 */
show.get = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AgreementController::show
 * @see app/Http/Controllers/AgreementController.php:93
 * @route '/agreement/{agreement}'
 */
show.head = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\AgreementController::show
 * @see app/Http/Controllers/AgreementController.php:93
 * @route '/agreement/{agreement}'
 */
    const showForm = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\AgreementController::show
 * @see app/Http/Controllers/AgreementController.php:93
 * @route '/agreement/{agreement}'
 */
        showForm.get = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\AgreementController::show
 * @see app/Http/Controllers/AgreementController.php:93
 * @route '/agreement/{agreement}'
 */
        showForm.head = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\AgreementController::edit
 * @see app/Http/Controllers/AgreementController.php:114
 * @route '/agreement/{agreement}/edit'
 */
export const edit = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/agreement/{agreement}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AgreementController::edit
 * @see app/Http/Controllers/AgreementController.php:114
 * @route '/agreement/{agreement}/edit'
 */
edit.url = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { agreement: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { agreement: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    agreement: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        agreement: typeof args.agreement === 'object'
                ? args.agreement.id
                : args.agreement,
                }

    return edit.definition.url
            .replace('{agreement}', parsedArgs.agreement.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AgreementController::edit
 * @see app/Http/Controllers/AgreementController.php:114
 * @route '/agreement/{agreement}/edit'
 */
edit.get = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AgreementController::edit
 * @see app/Http/Controllers/AgreementController.php:114
 * @route '/agreement/{agreement}/edit'
 */
edit.head = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\AgreementController::edit
 * @see app/Http/Controllers/AgreementController.php:114
 * @route '/agreement/{agreement}/edit'
 */
    const editForm = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\AgreementController::edit
 * @see app/Http/Controllers/AgreementController.php:114
 * @route '/agreement/{agreement}/edit'
 */
        editForm.get = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\AgreementController::edit
 * @see app/Http/Controllers/AgreementController.php:114
 * @route '/agreement/{agreement}/edit'
 */
        editForm.head = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\AgreementController::update
 * @see app/Http/Controllers/AgreementController.php:162
 * @route '/agreement/{agreement}'
 */
export const update = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/agreement/{agreement}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\AgreementController::update
 * @see app/Http/Controllers/AgreementController.php:162
 * @route '/agreement/{agreement}'
 */
update.url = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { agreement: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { agreement: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    agreement: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        agreement: typeof args.agreement === 'object'
                ? args.agreement.id
                : args.agreement,
                }

    return update.definition.url
            .replace('{agreement}', parsedArgs.agreement.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AgreementController::update
 * @see app/Http/Controllers/AgreementController.php:162
 * @route '/agreement/{agreement}'
 */
update.put = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\AgreementController::update
 * @see app/Http/Controllers/AgreementController.php:162
 * @route '/agreement/{agreement}'
 */
update.patch = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\AgreementController::update
 * @see app/Http/Controllers/AgreementController.php:162
 * @route '/agreement/{agreement}'
 */
    const updateForm = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\AgreementController::update
 * @see app/Http/Controllers/AgreementController.php:162
 * @route '/agreement/{agreement}'
 */
        updateForm.put = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\AgreementController::update
 * @see app/Http/Controllers/AgreementController.php:162
 * @route '/agreement/{agreement}'
 */
        updateForm.patch = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\AgreementController::destroy
 * @see app/Http/Controllers/AgreementController.php:179
 * @route '/agreement/{agreement}'
 */
export const destroy = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/agreement/{agreement}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\AgreementController::destroy
 * @see app/Http/Controllers/AgreementController.php:179
 * @route '/agreement/{agreement}'
 */
destroy.url = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { agreement: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { agreement: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    agreement: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        agreement: typeof args.agreement === 'object'
                ? args.agreement.id
                : args.agreement,
                }

    return destroy.definition.url
            .replace('{agreement}', parsedArgs.agreement.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AgreementController::destroy
 * @see app/Http/Controllers/AgreementController.php:179
 * @route '/agreement/{agreement}'
 */
destroy.delete = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\AgreementController::destroy
 * @see app/Http/Controllers/AgreementController.php:179
 * @route '/agreement/{agreement}'
 */
    const destroyForm = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\AgreementController::destroy
 * @see app/Http/Controllers/AgreementController.php:179
 * @route '/agreement/{agreement}'
 */
        destroyForm.delete = (args: { agreement: string | { id: string } } | [agreement: string | { id: string } ] | string | { id: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const agreement = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default agreement