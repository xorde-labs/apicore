import 'isomorphic-fetch';
import APICore from './index';

const base = 'https://jsonplaceholder.typicode.com';

const postModel = {
	userId: expect.any(Number),
	id: expect.any(Number),
	title: expect.any(String),
	body: expect.any(String),
};

describe('API Core', () => {
	it('Create instance', () => {
		const core = new APICore({
			base,
		});

		expect(core).toBeInstanceOf(APICore);
	});

	it('Minimal request', async () => {
		const core = new APICore({
			base,
		});

		const response = await core.fetch(core.base, 'posts', '1');

		expect(response).toMatchObject(postModel);
	});

	it('Request with query', async () => {
		const core = new APICore({
			base,
		});

		const response = await core.fetch(core.base, 'comments', '', 'GET', {
			query: { postId: 1 },
		});

		expect(response).toMatchObject([postModel]);
	});
});
