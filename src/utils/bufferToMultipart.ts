import { joinWithChar } from './joinWithChar';

interface Multipart {
	boundary: string;
	body: string;
}

/**
 * Convert a buffer to a multipart object
 * @param buffer
 * @param name
 * @param type
 * @param filename
 * @returns Multipart
 */
export const bufferToMultipart = (buffer: ArrayBuffer, name: string, type: string, filename?: string): Multipart => {
	const boundary = '----APICoreBoundary' + Math.random().toString(10).slice(2);
	const crlf = '\r\n';
	return {
		body: joinWithChar(
			crlf,
			'--' + boundary,
			`Content-Disposition: form-data; name="${name}"` + (filename ? `; filename="${filename}"` : ''),
			'Content-Type: ' + type,
			crlf,
			String(buffer),
			'--' + boundary + '--',
		),
		boundary,
	};
};
