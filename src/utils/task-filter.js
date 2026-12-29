// Đọc và kiểm tham số tìm kiếm, lọc cho GET /tasks.
const { parseId, parseFlag } = require('./input');
const { isValidDate } = require('./date');

const ALLOWED_PARAMS = ['q', 'done', 'assignee_id', 'due_from', 'due_to'];

function parseTaskFilter(query) {
  const unknown = [...new Set(query.keys())].filter(k => !ALLOWED_PARAMS.includes(k));
  if (unknown.length) {
    return { error: `Tham số không hỗ trợ: ${unknown.join(', ')}. Dùng ${ALLOWED_PARAMS.join(', ')}.` };
  }

  const filter = {
    q: query.get('q') ?? '',
    done: null,
    assigneeId: null,
    dueFrom: null,
    dueTo: null,
  };

  if (query.has('done')) {
    filter.done = parseFlag(query.get('done'));
    if (filter.done === undefined) {
      return { error: 'Tham số done chỉ nhận true hoặc false.' };
    }
  }

  if (query.has('assignee_id')) {
    filter.assigneeId = parseId(query.get('assignee_id'));
    if (filter.assigneeId === null) {
      return { error: 'assignee_id phải là số nguyên dương.' };
    }
  }

  for (const [name, key] of [['due_from', 'dueFrom'], ['due_to', 'dueTo']]) {
    if (!query.has(name)) continue;
    filter[key] = query.get(name);
    if (!isValidDate(filter[key])) {
      return { error: `${name} phải là ngày có thật, dạng YYYY-MM-DD.` };
    }
  }

  if (filter.dueFrom && filter.dueTo && filter.dueFrom > filter.dueTo) {
    return { error: 'due_from phải trước hoặc bằng due_to.' };
  }

  return { filter };
}

module.exports = { parseTaskFilter };
