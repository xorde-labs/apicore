export const isInstanceOfBodyInitCompatibleTypes = (value: any): boolean => {
	return (
		value instanceof String ||
		value instanceof Blob ||
		value instanceof Int8Array ||
		value instanceof Int16Array ||
		value instanceof Int32Array ||
		value instanceof Uint8Array ||
		value instanceof Uint16Array ||
		value instanceof Uint32Array ||
		value instanceof Uint8ClampedArray ||
		value instanceof Float32Array ||
		value instanceof Float64Array ||
		value instanceof DataView ||
		value instanceof ArrayBuffer ||
		value instanceof FormData
	);
};
