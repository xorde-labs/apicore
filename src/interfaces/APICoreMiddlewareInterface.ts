import { APICoreInterface } from './APICoreInterface';
import { APICoreException } from '../exceptions/APICoreException';
import { CoreFetchOptions } from '../types/RequestType';
import { URLPathPart } from '../types/URLPathPart';

export interface APICoreMiddlewareParams {
	base: string;
	controller: URLPathPart;
	endpoint: URLPathPart;
	options: CoreFetchOptions<any>;
	api: APICoreInterface;
	request: RequestInit;
}

type APICoreMiddlewareRequestInvoker = (request: RequestInit, params: APICoreMiddlewareParams) => Promise<RequestInit>;
type APICoreMiddlewareResponseInvoker = (response: Response, params: APICoreMiddlewareParams) => Promise<Response>;
type APICoreMiddlewareErrorInvoker = (
	error: APICoreException,
	params: APICoreMiddlewareParams,
) => Promise<APICoreException>;

type APICoreMiddlewareRequestStore = [APICoreMiddlewareRequestInvoker, APICoreMiddlewareInterface];
type APICoreMiddlewareResponseStore = [APICoreMiddlewareResponseInvoker, APICoreMiddlewareInterface];
type APICoreMiddlewareErrorStore = [APICoreMiddlewareErrorInvoker, APICoreMiddlewareInterface];

export interface APICoreMiddlewareStoreInterface {
	request: APICoreMiddlewareRequestStore[];
	response: APICoreMiddlewareResponseStore[];
	error: APICoreMiddlewareErrorStore[];
}

export interface APICoreMiddlewareInterface {
	request?: APICoreMiddlewareRequestInvoker;
	response?: APICoreMiddlewareResponseInvoker;
	error?: APICoreMiddlewareErrorInvoker;
}
