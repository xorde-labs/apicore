import { CoreFetchOptions, CoreFetchHeaders } from '../types/RequestType';
import { FetchMethod } from '../types/FetchMethod';
import { APICoreMiddlewareInterface } from './APICoreMiddlewareInterface';
import { EventEmitter } from 'events';
import { RawFetchResult } from '../types/RawFetchResult';

/**
 * API core interface.
 */
export interface APICoreInterface {
	readonly base: string;

	fetch: <TRes, TReq>(
		base: string,
		controller: string,
		endpoint: string,
		method: FetchMethod,
		options?: CoreFetchOptions<TReq>,
	) => Promise<RawFetchResult<TRes>>;

	appendHeaders: (headers: CoreFetchHeaders) => void;

	addMiddleware: (middleware: APICoreMiddlewareInterface) => void;

	events: EventEmitter;
}
