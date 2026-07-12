import test from 'node:test';
import assert from 'node:assert/strict';

const BASE_URL = 'http://localhost:9003';


class ScriptFetch
{
	static async getAll() {
		const response = await fetch(`${BASE_URL}/`, {
			method: 'get',
			headers: {
				'content-type': 'application/json'
			}
		});
		return response;
	}

	static async get(id) {
		const response = await fetch(`${BASE_URL}/${id}`, {
			method: 'get',
			headers: {
				'content-type': 'application/json'
			}
		});
		return response;
	}

	static async post() {
		const response = await fetch(`${BASE_URL}/`, {
			method: 'post',
			headers: {
				'content-type': 'application/json'
			}
		});
		return response;
	}

	static async delete(id) {
		const response = await fetch(`${BASE_URL}/${id}`, {
			method: 'delete',
			headers: {
				'content-type': 'application/json'
			}
		});
		return response;
	}

	static async put(todo_item) {
		const response = await fetch(`${BASE_URL}/`, {
			method: 'put',
			headers: {
				'content-type': 'application/json'
			},
			body: JSON.stringify(todo_item)
		});
		return response;
	}
};

const get_200 = test('GET all is 200', async () =>
{
	const response = await ScriptFetch.getAll();

	assert.ok( response.status === 200, `Expected 200, got ${response.status}` );

	const contentType = response.headers.get('content-type') || '';
	assert.match(contentType, /application\/json/i);
});


const post_then_delete_is_OK = test('POST & DELETE is OK', async () => 
{
	const response_post = await ScriptFetch.post();

    console.log(`POST response status: ${response_post.status}`);

	assert.ok( response_post.status === 200, `Expected 200, got ${response_post.status}`);

    const responseBody = await response_post.json();
    assert.ok(responseBody.id !== undefined, 'Response body does not contain an id');

	const response_delete = await ScriptFetch.delete(responseBody.id);
	assert.ok( response_delete.status === 200, `Expected 200, got ${response_delete.status}`);

});

const post_put_delete = test('Full CRUD with row count check.', async () => 
{
	// count total rows at start
	const all_row_request_start = await ScriptFetch.getAll(); 
	const all_rows_start = await all_row_request_start.json();
	const count_start = all_rows_start.length;

	const response_post = await ScriptFetch.post();
	const id = (await response_post.json()).id;

	const todo_item = {
		id: id,
		title: 'Updated Title',
		completed: 1
	};
	const response_put = await ScriptFetch.put(todo_item);

	const response_delete = await ScriptFetch.delete(id);
	
	// count total rows at start
	const all_row_request_end = await ScriptFetch.getAll(); 
	const all_rows_end = await all_row_request_end.json();
	const count_end = all_rows_end.length;

	assert.ok(count_start === count_end, `Expected row count to be the same after CRUD operations. Start: ${count_start}, End: ${count_end}`);
});