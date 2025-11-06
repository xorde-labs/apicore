export type APIExceptionTypes = 'LocalException' | 'ServerException' | string;

/**
 * Enriched error class for API errors
 */
export class APICoreException extends Error {
	constructor(
		public readonly message: string,
		public readonly code: number | null,
		public readonly externalMessages: string | string[] | null,
		public readonly type: APIExceptionTypes,
	) {
		super(`APICore: ${message}`);
	}
}
