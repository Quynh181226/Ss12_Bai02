const test = require('node:test');
const assert = require('node:assert/strict');
const { parseTaskFilter } = require('../src/utils/task-filter');

test('parseTaskFilter: tham số hợp lệ và query rỗng trả về filter đúng cấu trúc (tiêu chí 6, 13, 19)', () => {
  assert.deepStrictEqual(parseTaskFilter(new URLSearchParams('')), {
    filter: { q: '', done: null, assigneeId: null, dueFrom: null, dueTo: null },
  });
  assert.deepStrictEqual(parseTaskFilter(new URLSearchParams('q=&done=false&assignee_id=9&due_from=2026-12-10&due_to=2026-12-10')), {
    filter: { q: '', done: false, assigneeId: 9, dueFrom: '2026-12-10', dueTo: '2026-12-10' },
  });
});

test('parseTaskFilter: assignee_id sai dạng, bằng 0 hoặc rỗng trả về error (tiêu chí 14, 17)', () => {
  assert.ok(parseTaskFilter(new URLSearchParams('assignee_id=abc')).error);
  assert.ok(parseTaskFilter(new URLSearchParams('assignee_id=0')).error);
  assert.ok(parseTaskFilter(new URLSearchParams('assignee_id=')).error);
});

test('parseTaskFilter: ngày không có thật hoặc khoảng hạn ngược trả về error (tiêu chí 15, 16)', () => {
  assert.ok(parseTaskFilter(new URLSearchParams('due_from=2026-02-30')).error);
  assert.ok(parseTaskFilter(new URLSearchParams('due_to=2026-02-30')).error);
  assert.ok(parseTaskFilter(new URLSearchParams('due_from=2026-12-14&due_to=2026-12-10')).error);
});

test('parseTaskFilter: tham số lạ hoặc done sai giá trị trả về error (tiêu chí 18, 19)', () => {
  assert.ok(parseTaskFilter(new URLSearchParams('assignee=3')).error);
  assert.ok(parseTaskFilter(new URLSearchParams('q=x&assignee=3')).error);
  assert.ok(parseTaskFilter(new URLSearchParams('done=maybe')).error);
});
