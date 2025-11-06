/**
 * Removes trailing slash from a string
 * @param str String to remove trailing slash from
 * @returns String without trailing slash
 */
export const removeTrailingSlash = (str: string): string => {
	if (str[str.length - 1] === '/') {
		return str.slice(0, -1);
	}

	return str;
};
