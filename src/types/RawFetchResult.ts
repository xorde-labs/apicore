import { CoreFetchOptionQuery } from './RequestType';
import { URLPathPart } from './URLPathPart';

type RawRequest = {
	init: RequestInit;
	base: string;
	controller: URLPathPart;
	endpoint: URLPathPart;
	query?: CoreFetchOptionQuery;
};

type RawResponse = Response;

export type RawFetchResult<T> = {
	rawRequest: RawRequest;
	rawResponse: RawResponse;
	data: T;
};
