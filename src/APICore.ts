import { IErrorData } from './types/ResponseType';
import { CoreFetchOptions, CoreFetchHeaders, CoreFetchOptionQuery } from './types/RequestType';
import { APICoreInterface } from './interfaces/APICoreInterface';
import { APICoreException } from './exceptions/APICoreException';
import { isnot2XX3XX } from './utils/isStatusCode';
import { FetchMethod } from './types/FetchMethod';
import {
	APICoreMiddlewareInterface,
	APICoreMiddlewareParams,
	APICoreMiddlewareStoreInterface,
} from './interfaces/APICoreMiddlewareInterface';
import { safeJSONParse } from './utils/safeJSONParse';
import { removeTrailingSlash } from './utils/removeTrailingSlash';
import { keyValue } from 'ferramenta';
import { APICoreOptionsInterface } from './interfaces/APICoreOptionsInterface';
import { EventEmitter } from 'events';
import { joinWithChar } from './utils/joinWithChar';
import { URLPathPart } from './types/URLPathPart';
import { RawFetchResult } from './types/RawFetchResult';
import { toBodyInit } from './utils/toBodyInit';

export default class APICore implements APICoreInterface {
	headers: Headers = new Headers();
	readonly base: string;
	public readonly events = new EventEmitter();

	private middlewares: APICoreMiddlewareStoreInterface = {
		request: [],
		response: [],
		error: [],
	};

	constructor(private readonly coreOptions: APICoreOptionsInterface) {
		this.base = coreOptions.base;
		this.appendHeaders(coreOptions.headers);
		if (coreOptions.debug && coreOptions.fetch) console.debug('APICore: Using custom fetch function');
	}

	/**
	 * Appends headers object to the current headers.
	 * @param headers Collection of headers to append
	 */
	appendHeaders(headers: CoreFetchHeaders | undefined) {
		Object.entries(headers ?? {}).forEach(([key, val]) => this.headers.set(key, val));
	}

	/**
	 * Performs a fetch request to the given URL.
	 * @param base Base URL
	 * @param controller Controller name
	 * @param endpoint Endpoint name
	 * @param [method=GET] HTTP method to use
	 * @param {CoreFetchOptions} [options] Options for the request
	 * @returns A promise that resolves to an object containing the response data.
	 */
	private async _fetch<TRes, TReq>(
		base: string,
		controller: URLPathPart,
		endpoint: URLPathPart,
		method: FetchMethod = 'GET',
		options: CoreFetchOptions<TReq> = {},
	): Promise<RawFetchResult<TRes>> {
		const {
			body,
			query,
			applyMiddlewares = true,
			noHeaders = false,
			excludeHeaders = [],
			includeHeaders = [],
		} = options;
		const baseUrl =
			removeTrailingSlash(joinWithChar('/', base, controller, endpoint)) + this.objectToQueryString(query ?? {});

		const requestInit: RequestInit = {
			method: method,
			headers: noHeaders ? {} : this.processHeaders(this.headers, excludeHeaders, includeHeaders),
			body: toBodyInit(body),
		};

		const middlewareParams: APICoreMiddlewareParams = {
			base,
			controller,
			endpoint,
			options,
			request: requestInit,
			api: this,
		};

		let response: Response;
		let responseBody: string;

		const request: RequestInit = applyMiddlewares
			? await this.applyRequestMiddlewares(requestInit, middlewareParams)
			: requestInit;

		try {
			middlewareParams.request = request;

			if (this.coreOptions.debug) console.debug('APICore request:', keyValue({ baseUrl, request, applyMiddlewares }));

			typeof this.coreOptions.fetch === 'function'
				? (response = await this.coreOptions.fetch(baseUrl, request))
				: (response = await fetch(baseUrl, request));

			if (this.coreOptions.debug) console.debug('APICore response:', response);

			if (applyMiddlewares) {
				response = await this.applyResponseMiddlewares(response, middlewareParams);
			}

			responseBody = await response.clone().text();
		} catch (e) {
			const ex = new APICoreException(`Fetch failed ${String(e)}`, -1, null, 'LocalException');
			throw await this.applyErrorMiddlewares(ex, middlewareParams);
		}

		let data: TRes;
		try {
			data = safeJSONParse(responseBody);
		} catch (e) {
			const ex = new APICoreException('JSON parse failed', -1, String(e), 'LocalException');
			throw await this.applyErrorMiddlewares(ex, middlewareParams);
		}

		if (isnot2XX3XX(response.status)) {
			const errorResponse = data as IErrorData;
			console.debug('request', requestInit.headers);
			const ex = new APICoreException(
				`Server error status(code)=${response?.status} message=${errorResponse?.message}`,
				response?.status,
				errorResponse?.message,
				errorResponse?.type ?? 'ServerException',
			);
			throw await this.applyErrorMiddlewares(ex, middlewareParams);
		}

		if (options.expectResponseCode && response.status !== options.expectResponseCode) {
			const ex = new APICoreException(
				`Server returned unexpected status(code)=${response?.status} expected=${options.expectResponseCode}`,
				response?.status,
				null,
				'LocalException',
			);
			throw await this.applyErrorMiddlewares(ex, middlewareParams);
		}

		const rawRequest = {
			init: request,
			base,
			controller,
			endpoint,
			query,
		};
		const rawResponse = response.clone();

		return { data, rawRequest, rawResponse };
	}

	/**
	 * Performs a fetch request to the given URL.
	 * @param base Base URL
	 * @param controller Controller name
	 * @param endpoint Endpoint name
	 * @param [method=GET] HTTP method to use
	 * @param {CoreFetchOptions} [options] Options for the request
	 * @returns A promise that resolves to an object containing the response data.
	 */
	async fetch<TRes, TReq>(
		base: string,
		controller: URLPathPart,
		endpoint: URLPathPart,
		method: FetchMethod = 'GET',
		options: CoreFetchOptions<TReq> = {},
	): Promise<TRes> {
		const { data } = await this._fetch<TRes, TReq>(base, controller, endpoint, method, options);
		return data;
	}

	/**
	 * Performs a fetch request to the given URL and returns raw response.
	 * @param base Base URL
	 * @param controller Controller name
	 * @param endpoint Endpoint name
	 * @param [method=GET] HTTP method to use
	 * @param {CoreFetchOptions} [options] Options for the request
	 * @returns A promise that resolves to an object containing the response data.
	 */
	async fetchRaw<TRes, TReq>(
		base: string,
		controller: URLPathPart,
		endpoint: URLPathPart,
		method: FetchMethod = 'GET',
		options: CoreFetchOptions<TReq> = {},
	): Promise<RawFetchResult<TRes>> {
		return await this._fetch<TRes, TReq>(base, controller, endpoint, method, options);
	}

	/**
	 * Converts an object to a URL query string.
	 * @param query The object to convert.
	 * @returns The query string.
	 * @private
	 */
	private objectToQueryString(query: CoreFetchOptionQuery): string {
		if (!query) return '';
		const keyValTuples = Object.entries(query);
		if (keyValTuples.length === 0) {
			return '';
		}
		return '?' + keyValTuples.map(([key, val]) => `${key.toLowerCase()}=${val}`).join('&');
	}

	/**
	 * Adds a middleware handler to the middleware store.
	 * @param middleware The middleware to add.
	 */
	addMiddleware(middleware: APICoreMiddlewareInterface) {
		if (middleware.request) {
			this.middlewares.request.push([middleware.request, middleware]);
		}
		if (middleware.response) {
			this.middlewares.response.push([middleware.response, middleware]);
		}
		if (middleware.error) {
			this.middlewares.error.push([middleware.error, middleware]);
		}
	}

	/**
	 * Applies all request middlewares to the given data.
	 * @param request
	 * @param params
	 * @returns The request data after applying all middlewares.
	 */
	async applyRequestMiddlewares<T extends RequestInit>(request: T, params: APICoreMiddlewareParams): Promise<T> {
		try {
			for (const middleware of this.middlewares.request) {
				const [invoker, instance] = middleware;
				request = (await invoker.call(instance, request as any, params)) as T;
			}
		} catch (e) {
			console.error('APICore: Request middleware error', e);
		}

		return request;
	}

	/**
	 * Applies all response middlewares to the given data.
	 * @param response
	 * @param params
	 * @returns The data after applying all middlewares.
	 */
	async applyResponseMiddlewares<T>(response: T, params: APICoreMiddlewareParams): Promise<T> {
		try {
			for (const middleware of this.middlewares.response) {
				const [invoker, instance] = middleware;
				response = (await invoker.call(instance, response as any, params)) as T;
			}
		} catch (e) {
			console.error('APICore: Response middleware error', e);
		}

		return response;
	}

	/**
	 * Applies all error middlewares to the given data.
	 * @param error
	 * @param params
	 * @returns The error after applying all middlewares.
	 */
	async applyErrorMiddlewares<T>(error: T, params: APICoreMiddlewareParams): Promise<T> {
		try {
			for (const middleware of this.middlewares.error) {
				const [invoker, instance] = middleware;
				error = (await invoker.call(instance, error as any, params)) as T;
			}
		} catch (e) {
			console.error('APICore: Response middleware error', e);
		}

		return error;
	}

	/**
	 * Processes the headers to be sent with the request.
	 * @param headers The headers to process.
	 * @param excludeHeaders Headers to exclude.
	 * @param includeHeaders Headers to include (overrides excludeHeaders).
	 */
	private processHeaders(
		headers: Headers,
		excludeHeaders: string[] = [],
		includeHeaders: Record<string, string>[] = [],
	) {
		headers = new Headers(headers);

		if (excludeHeaders.length > 0) {
			excludeHeaders.forEach((header) => headers.delete(header));
		}

		if (includeHeaders.length > 0) {
			includeHeaders.forEach((header) => {
				const key = Object.keys(header)[0];
				headers.set(key, header[key]);
			});
		}

		return headers;
	}
}
