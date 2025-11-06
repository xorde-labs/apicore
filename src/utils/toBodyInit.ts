import { isInstanceOfBodyInitCompatibleTypes } from '../types/ValidBodyInitTypes';

export const toBodyInit = (body: any, bypass = false): any => {
	if (body === null || body === undefined) {
		return undefined;
	}
	if (bypass || isInstanceOfBodyInitCompatibleTypes(body)) {
		return body;
	}
	if (typeof body === 'object') {
		return JSON.stringify(body);
	}
	return body;
};
