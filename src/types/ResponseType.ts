export type TAPIRes<T> = IAPIResSuccess<T> | TAPIResError;

export interface IAPIResSuccess<T> {
	ok: true;
	data: T;
}

export type TAPIResError = IAPIServerError | IAPIInternalError;

export interface IErrorData {
	message: string | string[];
	statusCode: number;
	type?: string;
	error: string;
}

export interface IAPIServerError {
	ok: false;
	data: IErrorData;
}

export interface IAPIInternalError {
	ok: false;
	data: string;
	internal: true;
}
