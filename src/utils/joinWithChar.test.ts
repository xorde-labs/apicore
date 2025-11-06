import { joinWithChar } from './joinWithChar';

describe('joinWithChar', () => {
	it('Join strings with char', () => {
		expect(joinWithChar('/', 'a', 'b', 'c')).toBe('a/b/c');
	});

	it('Join strings with char and ignore empty strings', () => {
		expect(joinWithChar('/', 'a', '', 'b', 'c')).toBe('a/b/c');
	});

	it('Join strings with char and ignore undefined strings', () => {
		expect(joinWithChar('/', 'a', undefined, 'b', 'c')).toBe('a/b/c');
	});

	it('Join strings with char and ignore null strings', () => {
		expect(joinWithChar('/', 'a', null, 'b', 'c')).toBe('a/b/c');
	});

	it('Join strings and number with char', () => {
		expect(joinWithChar('/', 'a', 1, 'b', 'c')).toBe('a/1/b/c');
	});
});
