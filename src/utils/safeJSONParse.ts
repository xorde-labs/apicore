/**
 * Safely parses a JSON string. Exception will be raised if jsonString is malformed.
 * @param jsonString
 */
export const safeJSONParse = (jsonString: string): any => {
	if (jsonString === '') return {};
	return JSON.parse(jsonString);
};
