import { FetchType } from '../types/FetchType';
import { CoreFetchHeaders } from '../types/RequestType';

export interface APICoreOptionsInterface {
	/** Base URL of the API */
	base: string;

	/** Enable debug */
	debug?: boolean;

	/** Custom headers */
	headers?: CoreFetchHeaders;

	/** Custom `fetch` function to override global `fetch` */
	fetch?: FetchType;
}
