const test = require('node:test');
const assert = require('node:assert/strict');
const tasks = require('../data/tasks.json');
const { parseTaskFilter, filterTasks } = require('../src/utils/task-filter');

function idsFor(queryString) {
  const { filter } = parseTaskFilter(new URLSearchParams(queryString));
  return filterTasks(tasks, filter).map(t => t.id);
}

test('filterTasks: tìm theo tên không phân biệt dấu, chữ đ, rỗng và không có kết quả (tiêu chí 1, 3, 4, 6, 7)', () => {
  assert.deepStrictEqual(idsFor('q=đăng nhập'), [1, 5]);
  assert.deepStrictEqual(idsFor('q=dang nhap'), [1, 5]);
  assert.deepStrictEqual(idsFor('q=dat phong'), [4]);
  assert.deepStrictEqual(idsFor('q='), [1, 2, 3, 4, 5, 6]);
  assert.deepStrictEqual(idsFor('q=thanh toán'), []);
});

test('filterTasks: lọc theo người phụ trách và kết hợp với trạng thái, ô tìm (tiêu chí 8, 9, 10, 13)', () => {
  assert.deepStrictEqual(idsFor('assignee_id=3'), [1, 5]);
  assert.deepStrictEqual(idsFor('assignee_id=3&done=false'), [5]);
  assert.deepStrictEqual(idsFor('q=bao cao&assignee_id=2&done=false'), [3]);
  assert.deepStrictEqual(idsFor('assignee_id=9'), []);
});

test('filterTasks: lọc theo khoảng hạn tính cả hai đầu và bỏ việc chưa có hạn (tiêu chí 11, 12)', () => {
  assert.deepStrictEqual(idsFor('due_from=2026-12-10&due_to=2026-12-14'), [2, 3, 5]);
  assert.deepStrictEqual(idsFor('due_to=2026-12-31'), [1, 2, 3, 5, 6]);
});
