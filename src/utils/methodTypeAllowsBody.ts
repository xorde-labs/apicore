/**
 * Returns true if HTTP method type allows a body.
 * @param method HTTP method type.
 */
export const methodTypeAllowsBody = (method: string): boolean => {
	return !(method === 'GET' || method === 'HEAD' || method === 'OPTIONS');
};
