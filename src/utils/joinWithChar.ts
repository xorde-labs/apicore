/**
 * Concatenates all strings provided into one string,
 * separated by the desired character.
 *
 * Ignores nullish values and empty strings.
 */
export const joinWithChar = (char: string, ...args: (string | number | undefined | null)[]): string => {
	let joinedArgs = '';

	for (let i = 0; i < args.length; ++i) {
		const arg = args[i];
		if (arg === null || arg === '' || typeof arg === 'undefined') {
			continue;
		}
		if (i !== 0) {
			joinedArgs += char;
		}
		joinedArgs += arg;
	}

	return joinedArgs;
};
