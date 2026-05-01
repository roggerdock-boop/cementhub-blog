var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _client, _currentQuery, _currentQueryInitialState, _currentResult, _currentResultState, _currentResultOptions, _currentThenable, _selectError, _selectFn, _selectResult, _lastQueryWithDefinedData, _staleTimeoutId, _refetchIntervalId, _currentRefetchInterval, _trackedProps, _QueryObserver_instances, executeFetch_fn, updateStaleTimeout_fn, computeRefetchInterval_fn, updateRefetchInterval_fn, updateTimers_fn, clearStaleTimeout_fn, clearRefetchInterval_fn, updateQuery_fn, notify_fn, _a, _client2, _currentResult2, _currentMutation, _mutateOptions, _MutationObserver_instances, updateResult_fn, notify_fn2, _b;
import { c as createActor, E as ExternalBlob } from "./backend-DOIdhr00.js";
import { l as Subscribable, p as pendingThenable, m as resolveEnabled, s as shallowEqualObjects, n as resolveStaleTime, o as noop, q as environmentManager, t as isValidTimeout, v as timeUntilStale, w as timeoutManager, x as focusManager, y as fetchState, z as replaceData, A as notifyManager, C as hashKey, D as getDefaultState, r as reactExports, E as shouldThrowError, F as useQueryClient, k as getStoredToken } from "./index-CfJShtyR.js";
var QueryObserver = (_a = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _QueryObserver_instances);
    __privateAdd(this, _client);
    __privateAdd(this, _currentQuery);
    __privateAdd(this, _currentQueryInitialState);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentResultState);
    __privateAdd(this, _currentResultOptions);
    __privateAdd(this, _currentThenable);
    __privateAdd(this, _selectError);
    __privateAdd(this, _selectFn);
    __privateAdd(this, _selectResult);
    // This property keeps track of the last query with defined data.
    // It will be used to pass the previous data and query to the placeholder function between renders.
    __privateAdd(this, _lastQueryWithDefinedData);
    __privateAdd(this, _staleTimeoutId);
    __privateAdd(this, _refetchIntervalId);
    __privateAdd(this, _currentRefetchInterval);
    __privateAdd(this, _trackedProps, /* @__PURE__ */ new Set());
    this.options = options;
    __privateSet(this, _client, client);
    __privateSet(this, _selectError, null);
    __privateSet(this, _currentThenable, pendingThenable());
    this.bindMethods();
    this.setOptions(options);
  }
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    if (this.listeners.size === 1) {
      __privateGet(this, _currentQuery).addObserver(this);
      if (shouldFetchOnMount(__privateGet(this, _currentQuery), this.options)) {
        __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
      } else {
        this.updateResult();
      }
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.destroy();
    }
  }
  shouldFetchOnReconnect() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnReconnect
    );
  }
  shouldFetchOnWindowFocus() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnWindowFocus
    );
  }
  destroy() {
    this.listeners = /* @__PURE__ */ new Set();
    __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
    __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
    __privateGet(this, _currentQuery).removeObserver(this);
  }
  setOptions(options) {
    const prevOptions = this.options;
    const prevQuery = __privateGet(this, _currentQuery);
    this.options = __privateGet(this, _client).defaultQueryOptions(options);
    if (this.options.enabled !== void 0 && typeof this.options.enabled !== "boolean" && typeof this.options.enabled !== "function" && typeof resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== "boolean") {
      throw new Error(
        "Expected enabled to be a boolean or a callback that returns a boolean"
      );
    }
    __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
    __privateGet(this, _currentQuery).setOptions(this.options);
    if (prevOptions._defaulted && !shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client).getQueryCache().notify({
        type: "observerOptionsUpdated",
        query: __privateGet(this, _currentQuery),
        observer: this
      });
    }
    const mounted = this.hasListeners();
    if (mounted && shouldFetchOptionally(
      __privateGet(this, _currentQuery),
      prevQuery,
      this.options,
      prevOptions
    )) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
    this.updateResult();
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || resolveStaleTime(this.options.staleTime, __privateGet(this, _currentQuery)) !== resolveStaleTime(prevOptions.staleTime, __privateGet(this, _currentQuery)))) {
      __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
    }
    const nextRefetchInterval = __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this);
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || nextRefetchInterval !== __privateGet(this, _currentRefetchInterval))) {
      __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, nextRefetchInterval);
    }
  }
  getOptimisticResult(options) {
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), options);
    const result = this.createResult(query, options);
    if (shouldAssignObserverCurrentProperties(this, result)) {
      __privateSet(this, _currentResult, result);
      __privateSet(this, _currentResultOptions, this.options);
      __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    }
    return result;
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  trackResult(result, onPropTracked) {
    return new Proxy(result, {
      get: (target, key) => {
        this.trackProp(key);
        onPropTracked == null ? void 0 : onPropTracked(key);
        if (key === "promise") {
          this.trackProp("data");
          if (!this.options.experimental_prefetchInRender && __privateGet(this, _currentThenable).status === "pending") {
            __privateGet(this, _currentThenable).reject(
              new Error(
                "experimental_prefetchInRender feature flag is not enabled"
              )
            );
          }
        }
        return Reflect.get(target, key);
      }
    });
  }
  trackProp(key) {
    __privateGet(this, _trackedProps).add(key);
  }
  getCurrentQuery() {
    return __privateGet(this, _currentQuery);
  }
  refetch({ ...options } = {}) {
    return this.fetch({
      ...options
    });
  }
  fetchOptimistic(options) {
    const defaultedOptions = __privateGet(this, _client).defaultQueryOptions(options);
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), defaultedOptions);
    return query.fetch().then(() => this.createResult(query, defaultedOptions));
  }
  fetch(fetchOptions) {
    return __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this, {
      ...fetchOptions,
      cancelRefetch: fetchOptions.cancelRefetch ?? true
    }).then(() => {
      this.updateResult();
      return __privateGet(this, _currentResult);
    });
  }
  createResult(query, options) {
    var _a2;
    const prevQuery = __privateGet(this, _currentQuery);
    const prevOptions = this.options;
    const prevResult = __privateGet(this, _currentResult);
    const prevResultState = __privateGet(this, _currentResultState);
    const prevResultOptions = __privateGet(this, _currentResultOptions);
    const queryChange = query !== prevQuery;
    const queryInitialState = queryChange ? query.state : __privateGet(this, _currentQueryInitialState);
    const { state } = query;
    let newState = { ...state };
    let isPlaceholderData = false;
    let data;
    if (options._optimisticResults) {
      const mounted = this.hasListeners();
      const fetchOnMount = !mounted && shouldFetchOnMount(query, options);
      const fetchOptionally = mounted && shouldFetchOptionally(query, prevQuery, options, prevOptions);
      if (fetchOnMount || fetchOptionally) {
        newState = {
          ...newState,
          ...fetchState(state.data, query.options)
        };
      }
      if (options._optimisticResults === "isRestoring") {
        newState.fetchStatus = "idle";
      }
    }
    let { error, errorUpdatedAt, status } = newState;
    data = newState.data;
    let skipSelect = false;
    if (options.placeholderData !== void 0 && data === void 0 && status === "pending") {
      let placeholderData;
      if ((prevResult == null ? void 0 : prevResult.isPlaceholderData) && options.placeholderData === (prevResultOptions == null ? void 0 : prevResultOptions.placeholderData)) {
        placeholderData = prevResult.data;
        skipSelect = true;
      } else {
        placeholderData = typeof options.placeholderData === "function" ? options.placeholderData(
          (_a2 = __privateGet(this, _lastQueryWithDefinedData)) == null ? void 0 : _a2.state.data,
          __privateGet(this, _lastQueryWithDefinedData)
        ) : options.placeholderData;
      }
      if (placeholderData !== void 0) {
        status = "success";
        data = replaceData(
          prevResult == null ? void 0 : prevResult.data,
          placeholderData,
          options
        );
        isPlaceholderData = true;
      }
    }
    if (options.select && data !== void 0 && !skipSelect) {
      if (prevResult && data === (prevResultState == null ? void 0 : prevResultState.data) && options.select === __privateGet(this, _selectFn)) {
        data = __privateGet(this, _selectResult);
      } else {
        try {
          __privateSet(this, _selectFn, options.select);
          data = options.select(data);
          data = replaceData(prevResult == null ? void 0 : prevResult.data, data, options);
          __privateSet(this, _selectResult, data);
          __privateSet(this, _selectError, null);
        } catch (selectError) {
          __privateSet(this, _selectError, selectError);
        }
      }
    }
    if (__privateGet(this, _selectError)) {
      error = __privateGet(this, _selectError);
      data = __privateGet(this, _selectResult);
      errorUpdatedAt = Date.now();
      status = "error";
    }
    const isFetching = newState.fetchStatus === "fetching";
    const isPending = status === "pending";
    const isError = status === "error";
    const isLoading = isPending && isFetching;
    const hasData = data !== void 0;
    const result = {
      status,
      fetchStatus: newState.fetchStatus,
      isPending,
      isSuccess: status === "success",
      isError,
      isInitialLoading: isLoading,
      isLoading,
      data,
      dataUpdatedAt: newState.dataUpdatedAt,
      error,
      errorUpdatedAt,
      failureCount: newState.fetchFailureCount,
      failureReason: newState.fetchFailureReason,
      errorUpdateCount: newState.errorUpdateCount,
      isFetched: query.isFetched(),
      isFetchedAfterMount: newState.dataUpdateCount > queryInitialState.dataUpdateCount || newState.errorUpdateCount > queryInitialState.errorUpdateCount,
      isFetching,
      isRefetching: isFetching && !isPending,
      isLoadingError: isError && !hasData,
      isPaused: newState.fetchStatus === "paused",
      isPlaceholderData,
      isRefetchError: isError && hasData,
      isStale: isStale(query, options),
      refetch: this.refetch,
      promise: __privateGet(this, _currentThenable),
      isEnabled: resolveEnabled(options.enabled, query) !== false
    };
    const nextResult = result;
    if (this.options.experimental_prefetchInRender) {
      const hasResultData = nextResult.data !== void 0;
      const isErrorWithoutData = nextResult.status === "error" && !hasResultData;
      const finalizeThenableIfPossible = (thenable) => {
        if (isErrorWithoutData) {
          thenable.reject(nextResult.error);
        } else if (hasResultData) {
          thenable.resolve(nextResult.data);
        }
      };
      const recreateThenable = () => {
        const pending = __privateSet(this, _currentThenable, nextResult.promise = pendingThenable());
        finalizeThenableIfPossible(pending);
      };
      const prevThenable = __privateGet(this, _currentThenable);
      switch (prevThenable.status) {
        case "pending":
          if (query.queryHash === prevQuery.queryHash) {
            finalizeThenableIfPossible(prevThenable);
          }
          break;
        case "fulfilled":
          if (isErrorWithoutData || nextResult.data !== prevThenable.value) {
            recreateThenable();
          }
          break;
        case "rejected":
          if (!isErrorWithoutData || nextResult.error !== prevThenable.reason) {
            recreateThenable();
          }
          break;
      }
    }
    return nextResult;
  }
  updateResult() {
    const prevResult = __privateGet(this, _currentResult);
    const nextResult = this.createResult(__privateGet(this, _currentQuery), this.options);
    __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    __privateSet(this, _currentResultOptions, this.options);
    if (__privateGet(this, _currentResultState).data !== void 0) {
      __privateSet(this, _lastQueryWithDefinedData, __privateGet(this, _currentQuery));
    }
    if (shallowEqualObjects(nextResult, prevResult)) {
      return;
    }
    __privateSet(this, _currentResult, nextResult);
    const shouldNotifyListeners = () => {
      if (!prevResult) {
        return true;
      }
      const { notifyOnChangeProps } = this.options;
      const notifyOnChangePropsValue = typeof notifyOnChangeProps === "function" ? notifyOnChangeProps() : notifyOnChangeProps;
      if (notifyOnChangePropsValue === "all" || !notifyOnChangePropsValue && !__privateGet(this, _trackedProps).size) {
        return true;
      }
      const includedProps = new Set(
        notifyOnChangePropsValue ?? __privateGet(this, _trackedProps)
      );
      if (this.options.throwOnError) {
        includedProps.add("error");
      }
      return Object.keys(__privateGet(this, _currentResult)).some((key) => {
        const typedKey = key;
        const changed = __privateGet(this, _currentResult)[typedKey] !== prevResult[typedKey];
        return changed && includedProps.has(typedKey);
      });
    };
    __privateMethod(this, _QueryObserver_instances, notify_fn).call(this, { listeners: shouldNotifyListeners() });
  }
  onQueryUpdate() {
    this.updateResult();
    if (this.hasListeners()) {
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
}, _client = new WeakMap(), _currentQuery = new WeakMap(), _currentQueryInitialState = new WeakMap(), _currentResult = new WeakMap(), _currentResultState = new WeakMap(), _currentResultOptions = new WeakMap(), _currentThenable = new WeakMap(), _selectError = new WeakMap(), _selectFn = new WeakMap(), _selectResult = new WeakMap(), _lastQueryWithDefinedData = new WeakMap(), _staleTimeoutId = new WeakMap(), _refetchIntervalId = new WeakMap(), _currentRefetchInterval = new WeakMap(), _trackedProps = new WeakMap(), _QueryObserver_instances = new WeakSet(), executeFetch_fn = function(fetchOptions) {
  __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
  let promise = __privateGet(this, _currentQuery).fetch(
    this.options,
    fetchOptions
  );
  if (!(fetchOptions == null ? void 0 : fetchOptions.throwOnError)) {
    promise = promise.catch(noop);
  }
  return promise;
}, updateStaleTimeout_fn = function() {
  __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
  const staleTime = resolveStaleTime(
    this.options.staleTime,
    __privateGet(this, _currentQuery)
  );
  if (environmentManager.isServer() || __privateGet(this, _currentResult).isStale || !isValidTimeout(staleTime)) {
    return;
  }
  const time = timeUntilStale(__privateGet(this, _currentResult).dataUpdatedAt, staleTime);
  const timeout = time + 1;
  __privateSet(this, _staleTimeoutId, timeoutManager.setTimeout(() => {
    if (!__privateGet(this, _currentResult).isStale) {
      this.updateResult();
    }
  }, timeout));
}, computeRefetchInterval_fn = function() {
  return (typeof this.options.refetchInterval === "function" ? this.options.refetchInterval(__privateGet(this, _currentQuery)) : this.options.refetchInterval) ?? false;
}, updateRefetchInterval_fn = function(nextInterval) {
  __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
  __privateSet(this, _currentRefetchInterval, nextInterval);
  if (environmentManager.isServer() || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) === false || !isValidTimeout(__privateGet(this, _currentRefetchInterval)) || __privateGet(this, _currentRefetchInterval) === 0) {
    return;
  }
  __privateSet(this, _refetchIntervalId, timeoutManager.setInterval(() => {
    if (this.options.refetchIntervalInBackground || focusManager.isFocused()) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
  }, __privateGet(this, _currentRefetchInterval)));
}, updateTimers_fn = function() {
  __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
  __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this));
}, clearStaleTimeout_fn = function() {
  if (__privateGet(this, _staleTimeoutId)) {
    timeoutManager.clearTimeout(__privateGet(this, _staleTimeoutId));
    __privateSet(this, _staleTimeoutId, void 0);
  }
}, clearRefetchInterval_fn = function() {
  if (__privateGet(this, _refetchIntervalId)) {
    timeoutManager.clearInterval(__privateGet(this, _refetchIntervalId));
    __privateSet(this, _refetchIntervalId, void 0);
  }
}, updateQuery_fn = function() {
  const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), this.options);
  if (query === __privateGet(this, _currentQuery)) {
    return;
  }
  const prevQuery = __privateGet(this, _currentQuery);
  __privateSet(this, _currentQuery, query);
  __privateSet(this, _currentQueryInitialState, query.state);
  if (this.hasListeners()) {
    prevQuery == null ? void 0 : prevQuery.removeObserver(this);
    query.addObserver(this);
  }
}, notify_fn = function(notifyOptions) {
  notifyManager.batch(() => {
    if (notifyOptions.listeners) {
      this.listeners.forEach((listener) => {
        listener(__privateGet(this, _currentResult));
      });
    }
    __privateGet(this, _client).getQueryCache().notify({
      query: __privateGet(this, _currentQuery),
      type: "observerResultsUpdated"
    });
  });
}, _a);
function shouldLoadOnMount(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.state.data === void 0 && !(query.state.status === "error" && options.retryOnMount === false);
}
function shouldFetchOnMount(query, options) {
  return shouldLoadOnMount(query, options) || query.state.data !== void 0 && shouldFetchOn(query, options, options.refetchOnMount);
}
function shouldFetchOn(query, options, field) {
  if (resolveEnabled(options.enabled, query) !== false && resolveStaleTime(options.staleTime, query) !== "static") {
    const value = typeof field === "function" ? field(query) : field;
    return value === "always" || value !== false && isStale(query, options);
  }
  return false;
}
function shouldFetchOptionally(query, prevQuery, options, prevOptions) {
  return (query !== prevQuery || resolveEnabled(prevOptions.enabled, query) === false) && (!options.suspense || query.state.status !== "error") && isStale(query, options);
}
function isStale(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.isStaleByTime(resolveStaleTime(options.staleTime, query));
}
function shouldAssignObserverCurrentProperties(observer, optimisticResult) {
  if (!shallowEqualObjects(observer.getCurrentResult(), optimisticResult)) {
    return true;
  }
  return false;
}
var MutationObserver = (_b = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _MutationObserver_instances);
    __privateAdd(this, _client2);
    __privateAdd(this, _currentResult2);
    __privateAdd(this, _currentMutation);
    __privateAdd(this, _mutateOptions);
    __privateSet(this, _client2, client);
    this.setOptions(options);
    this.bindMethods();
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this);
    this.reset = this.reset.bind(this);
  }
  setOptions(options) {
    var _a2;
    const prevOptions = this.options;
    this.options = __privateGet(this, _client2).defaultMutationOptions(options);
    if (!shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client2).getMutationCache().notify({
        type: "observerOptionsUpdated",
        mutation: __privateGet(this, _currentMutation),
        observer: this
      });
    }
    if ((prevOptions == null ? void 0 : prevOptions.mutationKey) && this.options.mutationKey && hashKey(prevOptions.mutationKey) !== hashKey(this.options.mutationKey)) {
      this.reset();
    } else if (((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state.status) === "pending") {
      __privateGet(this, _currentMutation).setOptions(this.options);
    }
  }
  onUnsubscribe() {
    var _a2;
    if (!this.hasListeners()) {
      (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    }
  }
  onMutationUpdate(action) {
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn2).call(this, action);
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult2);
  }
  reset() {
    var _a2;
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, void 0);
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn2).call(this);
  }
  mutate(variables, options) {
    var _a2;
    __privateSet(this, _mutateOptions, options);
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, __privateGet(this, _client2).getMutationCache().build(__privateGet(this, _client2), this.options));
    __privateGet(this, _currentMutation).addObserver(this);
    return __privateGet(this, _currentMutation).execute(variables);
  }
}, _client2 = new WeakMap(), _currentResult2 = new WeakMap(), _currentMutation = new WeakMap(), _mutateOptions = new WeakMap(), _MutationObserver_instances = new WeakSet(), updateResult_fn = function() {
  var _a2;
  const state = ((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state) ?? getDefaultState();
  __privateSet(this, _currentResult2, {
    ...state,
    isPending: state.status === "pending",
    isSuccess: state.status === "success",
    isError: state.status === "error",
    isIdle: state.status === "idle",
    mutate: this.mutate,
    reset: this.reset
  });
}, notify_fn2 = function(action) {
  notifyManager.batch(() => {
    var _a2, _b2, _c, _d, _e, _f, _g, _h;
    if (__privateGet(this, _mutateOptions) && this.hasListeners()) {
      const variables = __privateGet(this, _currentResult2).variables;
      const onMutateResult = __privateGet(this, _currentResult2).context;
      const context = {
        client: __privateGet(this, _client2),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
      if ((action == null ? void 0 : action.type) === "success") {
        try {
          (_b2 = (_a2 = __privateGet(this, _mutateOptions)).onSuccess) == null ? void 0 : _b2.call(
            _a2,
            action.data,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_d = (_c = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _d.call(
            _c,
            action.data,
            null,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      } else if ((action == null ? void 0 : action.type) === "error") {
        try {
          (_f = (_e = __privateGet(this, _mutateOptions)).onError) == null ? void 0 : _f.call(
            _e,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_h = (_g = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _h.call(
            _g,
            void 0,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      }
    }
    this.listeners.forEach((listener) => {
      listener(__privateGet(this, _currentResult2));
    });
  });
}, _b);
var IsRestoringContext = reactExports.createContext(false);
var useIsRestoring = () => reactExports.useContext(IsRestoringContext);
IsRestoringContext.Provider;
function createValue() {
  let isReset = false;
  return {
    clearReset: () => {
      isReset = false;
    },
    reset: () => {
      isReset = true;
    },
    isReset: () => {
      return isReset;
    }
  };
}
var QueryErrorResetBoundaryContext = reactExports.createContext(createValue());
var useQueryErrorResetBoundary = () => reactExports.useContext(QueryErrorResetBoundaryContext);
var ensurePreventErrorBoundaryRetry = (options, errorResetBoundary, query) => {
  const throwOnError = (query == null ? void 0 : query.state.error) && typeof options.throwOnError === "function" ? shouldThrowError(options.throwOnError, [query.state.error, query]) : options.throwOnError;
  if (options.suspense || options.experimental_prefetchInRender || throwOnError) {
    if (!errorResetBoundary.isReset()) {
      options.retryOnMount = false;
    }
  }
};
var useClearResetErrorBoundary = (errorResetBoundary) => {
  reactExports.useEffect(() => {
    errorResetBoundary.clearReset();
  }, [errorResetBoundary]);
};
var getHasError = ({
  result,
  errorResetBoundary,
  throwOnError,
  query,
  suspense
}) => {
  return result.isError && !errorResetBoundary.isReset() && !result.isFetching && query && (suspense && result.data === void 0 || shouldThrowError(throwOnError, [result.error, query]));
};
var ensureSuspenseTimers = (defaultedOptions) => {
  if (defaultedOptions.suspense) {
    const MIN_SUSPENSE_TIME_MS = 1e3;
    const clamp = (value) => value === "static" ? value : Math.max(value ?? MIN_SUSPENSE_TIME_MS, MIN_SUSPENSE_TIME_MS);
    const originalStaleTime = defaultedOptions.staleTime;
    defaultedOptions.staleTime = typeof originalStaleTime === "function" ? (...args) => clamp(originalStaleTime(...args)) : clamp(originalStaleTime);
    if (typeof defaultedOptions.gcTime === "number") {
      defaultedOptions.gcTime = Math.max(
        defaultedOptions.gcTime,
        MIN_SUSPENSE_TIME_MS
      );
    }
  }
};
var willFetch = (result, isRestoring) => result.isLoading && result.isFetching && !isRestoring;
var shouldSuspend = (defaultedOptions, result) => (defaultedOptions == null ? void 0 : defaultedOptions.suspense) && result.isPending;
var fetchOptimistic = (defaultedOptions, observer, errorResetBoundary) => observer.fetchOptimistic(defaultedOptions).catch(() => {
  errorResetBoundary.clearReset();
});
function useBaseQuery(options, Observer, queryClient) {
  var _a2, _b2, _c, _d;
  const isRestoring = useIsRestoring();
  const errorResetBoundary = useQueryErrorResetBoundary();
  const client = useQueryClient();
  const defaultedOptions = client.defaultQueryOptions(options);
  (_b2 = (_a2 = client.getDefaultOptions().queries) == null ? void 0 : _a2._experimental_beforeQuery) == null ? void 0 : _b2.call(
    _a2,
    defaultedOptions
  );
  const query = client.getQueryCache().get(defaultedOptions.queryHash);
  defaultedOptions._optimisticResults = isRestoring ? "isRestoring" : "optimistic";
  ensureSuspenseTimers(defaultedOptions);
  ensurePreventErrorBoundaryRetry(defaultedOptions, errorResetBoundary, query);
  useClearResetErrorBoundary(errorResetBoundary);
  const isNewCacheEntry = !client.getQueryCache().get(defaultedOptions.queryHash);
  const [observer] = reactExports.useState(
    () => new Observer(
      client,
      defaultedOptions
    )
  );
  const result = observer.getOptimisticResult(defaultedOptions);
  const shouldSubscribe = !isRestoring && options.subscribed !== false;
  reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => {
        const unsubscribe = shouldSubscribe ? observer.subscribe(notifyManager.batchCalls(onStoreChange)) : noop;
        observer.updateResult();
        return unsubscribe;
      },
      [observer, shouldSubscribe]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  reactExports.useEffect(() => {
    observer.setOptions(defaultedOptions);
  }, [defaultedOptions, observer]);
  if (shouldSuspend(defaultedOptions, result)) {
    throw fetchOptimistic(defaultedOptions, observer, errorResetBoundary);
  }
  if (getHasError({
    result,
    errorResetBoundary,
    throwOnError: defaultedOptions.throwOnError,
    query,
    suspense: defaultedOptions.suspense
  })) {
    throw result.error;
  }
  (_d = (_c = client.getDefaultOptions().queries) == null ? void 0 : _c._experimental_afterQuery) == null ? void 0 : _d.call(
    _c,
    defaultedOptions,
    result
  );
  if (defaultedOptions.experimental_prefetchInRender && !environmentManager.isServer() && willFetch(result, isRestoring)) {
    const promise = isNewCacheEntry ? (
      // Fetch immediately on render in order to ensure `.promise` is resolved even if the component is unmounted
      fetchOptimistic(defaultedOptions, observer, errorResetBoundary)
    ) : (
      // subscribe to the "cache promise" so that we can finalize the currentThenable once data comes in
      query == null ? void 0 : query.promise
    );
    promise == null ? void 0 : promise.catch(noop).finally(() => {
      observer.updateResult();
    });
  }
  return !defaultedOptions.notifyOnChangeProps ? observer.trackResult(result) : result;
}
function useQuery(options, queryClient) {
  return useBaseQuery(options, QueryObserver);
}
function useMutation(options, queryClient) {
  const client = useQueryClient();
  const [observer] = reactExports.useState(
    () => new MutationObserver(
      client,
      options
    )
  );
  reactExports.useEffect(() => {
    observer.setOptions(options);
  }, [observer, options]);
  const result = reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => observer.subscribe(notifyManager.batchCalls(onStoreChange)),
      [observer]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  const mutate = reactExports.useCallback(
    (variables, mutateOptions) => {
      observer.mutate(variables, mutateOptions).catch(noop);
    },
    [observer]
  );
  if (result.error && shouldThrowError(observer.options.throwOnError, [result.error])) {
    throw result.error;
  }
  return { ...result, mutate, mutateAsync: result.mutate };
}
var ArticleStatus = /* @__PURE__ */ ((ArticleStatus2) => {
  ArticleStatus2["published"] = "published";
  ArticleStatus2["draft"] = "draft";
  return ArticleStatus2;
})(ArticleStatus || {});
var Category = /* @__PURE__ */ ((Category2) => {
  Category2["AFR"] = "AFR";
  Category2["EnergyOptimization"] = "EnergyOptimization";
  Category2["Kiln"] = "Kiln";
  Category2["CementMill"] = "CementMill";
  Category2["RawMill"] = "RawMill";
  return Category2;
})(Category || {});
var SortBy = /* @__PURE__ */ ((SortBy2) => {
  SortBy2["date"] = "date";
  SortBy2["viewCount"] = "viewCount";
  return SortBy2;
})(SortBy || {});
const CATEGORY_LABELS = {
  RawMill: "Raw Mill",
  CementMill: "Cement Mill",
  Kiln: "Kiln",
  AFR: "AFR",
  EnergyOptimization: "Energy Optimization"
};
const CATEGORY_COLORS = {
  RawMill: "bg-primary/10 text-primary",
  CementMill: "bg-accent/10 text-accent-foreground",
  Kiln: "bg-destructive/10 text-destructive",
  AFR: "bg-secondary text-secondary-foreground",
  EnergyOptimization: "bg-primary/15 text-primary"
};
function formatDate(timestamp) {
  return new Date(Number(timestamp)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
function estimateReadTime(content) {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}
const __vite_import_meta_env__ = { "BASE_URL": "/", "DEV": false, "MODE": "production", "PROD": true, "SSR": false };
function getCanisterId() {
  try {
    const env = __vite_import_meta_env__;
    const fromVite = (env == null ? void 0 : env.VITE_BACKEND_CANISTER_ID) ?? (env == null ? void 0 : env.CANISTER_ID_BACKEND);
    if (fromVite && typeof fromVite === "string" && fromVite !== "undefined" && fromVite.length > 0) {
      return fromVite;
    }
  } catch {
  }
  try {
    const cfg = window.__caffeine_env ?? {};
    const cid = cfg.backend_canister_id ?? "";
    if (cid.length > 0 && cid !== "undefined") return cid;
  } catch {
  }
  return null;
}
const noopUpload = async (_file) => new Uint8Array();
const noopDownload = async (_bytes) => ExternalBlob.fromURL("");
const canisterId = getCanisterId();
const actor = canisterId ? (() => {
  try {
    return createActor(canisterId, noopUpload, noopDownload);
  } catch {
    return null;
  }
})() : null;
const now = BigInt(Date.now());
const DAY = BigInt(864e5);
const SAMPLE_ARTICLES = [
  {
    id: BigInt(1),
    slug: "optimizing-raw-mill-grinding-efficiency",
    title: "Optimizing Raw Mill Grinding Efficiency: A Practical Guide",
    excerpt: "Discover proven strategies to improve throughput, reduce specific energy consumption, and extend wear-part life in your raw mill circuit.",
    content: "## Introduction\nRaw mill grinding is one of the highest energy-consuming operations in a cement plant. Achieving optimal efficiency requires a systematic approach to process control, maintenance scheduling, and equipment configuration.\n\n## Key Parameters\nFocus on feed moisture, mill inlet/outlet differential pressure, separator speed, and specific power consumption. Even a 1 kWh/t improvement across a 3000 t/d plant saves significant costs annually.\n\n## Practical Steps\n1. Establish baseline KPIs via a performance audit\n2. Calibrate online moisture analysers\n3. Tune classifier speed to target PSD\n4. Implement expert-system-based PID loops\n\n## Conclusion\nSystematic optimisation of raw grinding can yield 5–10% energy savings and a measurable increase in mill throughput.",
    category: Category.RawMill,
    authorName: "Dr. Ahmed Hassan",
    publishDate: now - DAY * BigInt(3),
    lastUpdated: now - DAY * BigInt(3),
    viewCount: BigInt(1240),
    status: ArticleStatus.published,
    metaDescription: "Proven strategies to improve throughput, reduce energy, and extend wear-part life in raw mill circuits.",
    featuredImageUrl: void 0
  },
  {
    id: BigInt(2),
    slug: "cement-mill-separator-efficiency-improvements",
    title: "Cement Mill Separator Efficiency: Modern Approaches",
    excerpt: "Third-generation separators dramatically reduce circulating load and improve cement particle size distribution — here's how to get the most from yours.",
    content: "## Background\nThe cement mill separator is the critical quality control point in the finish-grinding circuit. An inefficient separator forces high circulating loads, wasting energy and degrading cement quality.\n\n## Third-Generation Advantages\nModern dynamic separators achieve sharp cuts at desired finenesses, reducing the circulating load from 300% to below 150% in many installations.\n\n## Optimisation Checklist\n- Inspect rotor blades and guide vanes quarterly\n- Verify air-flow balance across the separator\n- Cross-check separator efficiency curve against design\n- Log reject and product residues at 45 µm and 90 µm\n\n## Case Study\nA 200 t/h mill increased output by 14% after separator refurbishment with no change to specific power consumption.",
    category: Category.CementMill,
    authorName: "Eng. Maria Santos",
    publishDate: now - DAY * BigInt(7),
    lastUpdated: now - DAY * BigInt(7),
    viewCount: BigInt(987),
    status: ArticleStatus.published,
    metaDescription: "Modern separator techniques to reduce circulating load and improve cement PSD in finish-grinding circuits.",
    featuredImageUrl: void 0
  },
  {
    id: BigInt(3),
    slug: "kiln-burning-zone-temperature-control",
    title: "Mastering Kiln Burning Zone Temperature Control",
    excerpt: "Stable burning zone temperatures are the foundation of consistent clinker quality. Learn how to identify instability causes and implement effective corrective actions.",
    content: "## Why Burning Zone Stability Matters\nThe burning zone of a rotary kiln operates at 1400-1500 degC. Thermal fluctuations directly impact free-lime content, clinker C3S formation, and coating behaviour.\n\n## Common Instability Causes\n- Raw mix chemistry variations (LSF, SR, AR)\n- Feed rate surges from raw mill interruptions\n- Fuel quality swings\n- Primary air / secondary air imbalance\n\n## Control Strategies\n1. Implement real-time raw mix correction via online XRF\n2. Use a heat-camera pyrometer with automatic emissivity correction\n3. Establish a burning zone index composite KPI\n4. Deploy model-predictive control (MPC) to anticipate kiln disturbances\n\n## Results\nPlants deploying MPC for kiln burning zone control consistently report 5 degC stability versus 25 degC with manual control.",
    category: Category.Kiln,
    authorName: "Dr. Peter Müller",
    publishDate: now - DAY * BigInt(12),
    lastUpdated: now - DAY * BigInt(12),
    viewCount: BigInt(2105),
    status: ArticleStatus.published,
    metaDescription: "Identify burning zone instability causes and implement effective corrective actions for consistent clinker quality.",
    featuredImageUrl: void 0
  },
  {
    id: BigInt(4),
    slug: "alternative-fuels-co-processing-cement-kiln",
    title: "Alternative Fuels Co-Processing in Cement Kilns",
    excerpt: "Co-processing waste-derived fuels can cut fuel costs by 30–50% while reducing landfill burden. This guide covers qualification, handling, and feeding best practices.",
    content: "## The Business Case\nAlternative fuels (AF) typically cost 30-70% less than coal or petcoke on a calorific-value basis. Plants in Europe routinely achieve thermal substitution rates (TSR) above 70%.\n\n## Fuel Categories\n- Solid recovered fuel (SRF / RDF)\n- Tyres (whole or shredded)\n- Biomass (agricultural residues, wood waste)\n- Liquid hazardous waste\n- Sewage sludge\n\n## Pre-qualification Requirements\n- Calorific value and moisture limits\n- Chlorine content less than 0.5% (to limit bypass demand)\n- Heavy metal limits per national regulations\n\n## Operational Considerations\nFeeding AF at the main burner vs. the calciner affects burning zone temperature and NOx. Detailed mass and energy balance modelling is essential before increasing TSR beyond 20%.",
    category: Category.AFR,
    authorName: "Eng. Priya Nair",
    publishDate: now - DAY * BigInt(18),
    lastUpdated: now - DAY * BigInt(18),
    viewCount: BigInt(1567),
    status: ArticleStatus.published,
    metaDescription: "Co-processing waste-derived fuels to cut costs and reduce environmental impact in cement kilns.",
    featuredImageUrl: void 0
  },
  {
    id: BigInt(5),
    slug: "energy-optimization-waste-heat-recovery",
    title: "Waste Heat Recovery Systems for Cement Plants",
    excerpt: "Converting kiln exhaust and clinker cooler waste heat to electricity can self-generate 25–35% of a plant's power needs with payback periods under 6 years.",
    content: "## Overview\nA typical dry-process cement plant emits 35-40% of its thermal input as waste heat via the preheater exit gas and clinker cooler vent. Organic Rankine Cycle (ORC) and steam Rankine systems can recover this energy as electrical power.\n\n## System Configurations\n- Combined WHR: Preheater + cooler in a single steam circuit (most common)\n- ORC only: Lower temperature threshold, suitable for smaller kilns\n- Co-generation: Power + process heat for drying raw materials\n\n## Typical Yields\n- 2000 t/d kiln: 3-4 MW (28% of plant demand)\n- 4000 t/d kiln: 7-9 MW (32% of plant demand)\n- 6000 t/d kiln: 11-14 MW (35% of plant demand)\n\n## Financial Model\nAt $0.08/kWh avoided cost and 8400 operating hours per year, a 5 MW WHR plant saves ~$3.4M annually, giving a simple payback of 4-6 years on a $15-20M investment.",
    category: Category.EnergyOptimization,
    authorName: "Dr. Li Wei",
    publishDate: now - DAY * BigInt(25),
    lastUpdated: now - DAY * BigInt(25),
    viewCount: BigInt(3021),
    status: ArticleStatus.published,
    metaDescription: "How waste heat recovery systems convert kiln exhaust to electricity, self-generating 25–35% of plant power.",
    featuredImageUrl: void 0
  },
  {
    id: BigInt(6),
    slug: "raw-mill-vertical-roller-mill-maintenance",
    title: "Vertical Roller Mill Maintenance: Reducing Unplanned Downtime",
    excerpt: "VRMs deliver excellent grinding efficiency but require disciplined maintenance programmes. Here's a structured approach to predictive and preventive care.",
    content: "## Introduction\nVertical roller mills (VRMs) have become the dominant raw grinding technology in new plants thanks to 30-40% lower specific power versus ball mills. However, unplanned downtime is costly and often avoidable.\n\n## Critical Wear Components\n- Grinding rollers and table liners\n- Hydraulic cylinders and seals\n- Separator rotor blades\n- Gas-seal rings and air-lock feeding devices\n\n## Predictive Maintenance Tools\n1. Vibration monitoring on gearbox and rollers\n2. Oil analysis (viscosity, metallic particles, water content)\n3. Thermal imaging of roller bearings\n4. Historical trending of grinding pressure vs. throughput\n\n## Recommended Inspection Intervals\n- Roller tyres: Monthly inspection, replace at 20 mm wear\n- Table liner: Monthly inspection, replace at 30 mm wear\n- Separator blades: Quarterly inspection, replace on visible erosion\n- Hydraulic seals: Annual inspection, replace on any leakage",
    category: Category.RawMill,
    authorName: "Eng. Carlos Rivera",
    publishDate: now - DAY * BigInt(30),
    lastUpdated: now - DAY * BigInt(30),
    viewCount: BigInt(876),
    status: ArticleStatus.published,
    metaDescription: "Structured predictive and preventive maintenance for vertical roller mills to reduce unplanned downtime.",
    featuredImageUrl: void 0
  }
];
function sampleListResult(articles, page, pageSize) {
  const start = page * pageSize;
  return {
    articles: articles.slice(start, start + pageSize),
    total: BigInt(articles.length),
    page: BigInt(page),
    pageSize: BigInt(pageSize)
  };
}
function useLatestArticles(n = 6) {
  return useQuery({
    queryKey: ["articles", "latest", n],
    queryFn: async () => {
      if (!actor) return SAMPLE_ARTICLES.slice(0, n);
      return actor.getLatestArticles(BigInt(n));
    }
  });
}
function usePopularArticles(n = 6) {
  return useQuery({
    queryKey: ["articles", "popular", n],
    queryFn: async () => {
      if (!actor) {
        return [...SAMPLE_ARTICLES].sort((a, b) => Number(b.viewCount - a.viewCount)).slice(0, n);
      }
      return actor.getPopularArticles(BigInt(n));
    }
  });
}
function useListArticles(filter) {
  const page = filter.page ?? 0;
  const pageSize = filter.pageSize ?? 12;
  const fullFilter = {
    sortBy: filter.sortBy ?? SortBy.date,
    page: BigInt(page),
    pageSize: BigInt(pageSize),
    ...filter.category !== void 0 ? { category: filter.category } : {},
    ...filter.status !== void 0 ? { status: filter.status } : {}
  };
  return useQuery({
    queryKey: ["articles", "list", fullFilter],
    queryFn: async () => {
      if (!actor) {
        let items = SAMPLE_ARTICLES.filter(
          (a) => (!fullFilter.status || a.status === fullFilter.status) && (!fullFilter.category || a.category === fullFilter.category)
        );
        if (fullFilter.sortBy === SortBy.viewCount) {
          items = items.sort((a, b) => Number(b.viewCount - a.viewCount));
        }
        return sampleListResult(items, page, pageSize);
      }
      return actor.listArticles(fullFilter);
    }
  });
}
function useSearchArticles(query) {
  return useQuery({
    queryKey: ["articles", "search", query],
    queryFn: async () => {
      if (!query.trim()) return [];
      if (!actor) {
        const q = query.toLowerCase();
        return SAMPLE_ARTICLES.filter(
          (a) => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q) || a.content.toLowerCase().includes(q)
        );
      }
      return actor.searchArticles(query.trim());
    },
    enabled: query.trim().length > 1
  });
}
function useArticleBySlug(slug) {
  return useQuery({
    queryKey: ["articles", "slug", slug],
    queryFn: async () => {
      if (!slug) return null;
      if (!actor) {
        return SAMPLE_ARTICLES.find((a) => a.slug === slug) ?? null;
      }
      return actor.getArticleBySlug(slug);
    },
    enabled: !!slug
  });
}
function useArticle(id) {
  return useQuery({
    queryKey: ["articles", "id", id == null ? void 0 : id.toString()],
    queryFn: async () => {
      if (id === void 0) return null;
      if (!actor) {
        return SAMPLE_ARTICLES.find((a) => a.id === id) ?? null;
      }
      return actor.getArticle(id);
    },
    enabled: id !== void 0
  });
}
function useIncrementViewCount() {
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) return;
      await actor.incrementViewCount(id);
    }
  });
}
function useCreateArticle() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Backend not available");
      const token = getStoredToken();
      console.log(
        "[useCreateArticle] token prefix:",
        (token == null ? void 0 : token.slice(0, 8)) ?? "null"
      );
      if (!token) throw new Error("SESSION_EXPIRED");
      const valid = await actor.adminVerifyToken(token);
      if (!valid) throw new Error("SESSION_EXPIRED");
      return actor.createArticle(token, input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["articles"] });
    }
  });
}
function useUpdateArticle() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Backend not available");
      const token = getStoredToken();
      console.log(
        "[useUpdateArticle] token prefix:",
        (token == null ? void 0 : token.slice(0, 8)) ?? "null",
        "id:",
        input.id.toString()
      );
      if (!token) throw new Error("SESSION_EXPIRED");
      const valid = await actor.adminVerifyToken(token);
      if (!valid) throw new Error("SESSION_EXPIRED");
      return actor.updateArticle(token, input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["articles"] });
    }
  });
}
function useDeleteArticle() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Backend not available");
      const token = getStoredToken();
      console.log(
        "[useDeleteArticle] token prefix:",
        (token == null ? void 0 : token.slice(0, 8)) ?? "null",
        "id:",
        id.toString()
      );
      if (!token) throw new Error("SESSION_EXPIRED");
      const valid = await actor.adminVerifyToken(token);
      if (!valid) throw new Error("SESSION_EXPIRED");
      return actor.deleteArticle(token, id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["articles"] });
    }
  });
}
function usePublishedArticles(filter) {
  return useListArticles({ ...filter, status: ArticleStatus.published });
}
export {
  ArticleStatus as A,
  CATEGORY_LABELS as C,
  SortBy as S,
  usePopularArticles as a,
  useSearchArticles as b,
  usePublishedArticles as c,
  Category as d,
  useArticleBySlug as e,
  useIncrementViewCount as f,
  estimateReadTime as g,
  formatDate as h,
  useDeleteArticle as i,
  useListArticles as j,
  CATEGORY_COLORS as k,
  useArticle as l,
  useCreateArticle as m,
  useUpdateArticle as n,
  useQuery as o,
  useLatestArticles as u
};
