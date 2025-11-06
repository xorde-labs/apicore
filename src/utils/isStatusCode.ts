export const is2XX = (status: number) => status >= 200 && status < 300;
export const is3XX = (status: number) => status >= 300 && status < 400;

/**
 * Checks if the given status code is not 2XX (success) or 3XX (informational) status code.
 * @param status
 */
export const isnot2XX3XX = (status: number) => !is2XX(status) && !is3XX(status);
