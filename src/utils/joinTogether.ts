import { joinWithChar } from './joinWithChar';

/**
 * Concatenates all strings provided into one string.
 *
 * Ignores nullish values and empty strings.
 */
export const joinTogether = (...args: (string | number | undefined | null)[]) => joinWithChar('', ...args);
