import { RawFetchResult } from './RawFetchResult';

export type CoreFetchHeaders = Record<string, string>;

export type CoreFetchOptionQuery = Record<string, string | number | Date | boolean>;

export type CoreFetchOptions<T> = {
	/** Object body of the request */
	body?: T;

	/** Query parameters of the request as an object */
	query?: CoreFetchOptionQuery;

	/** Should API core process middlewares? */
	applyMiddlewares?: boolean;

	/** Should API core remove headers */
	noHeaders?: boolean;

	/** Should API core exclude specific headers */
	excludeHeaders?: string[];

	/** Should API core include specific headers */
	includeHeaders?: Record<string, string>[];

	/** Should API core expect specific response code, if server returns not expected code and exception will raise */
	expectResponseCode?: number;
};
