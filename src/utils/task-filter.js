// Đọc, kiểm tham số và lọc danh sách việc cho GET /tasks.
const { parseId, parseFlag } = require('./input');
const { isValidDate } = require('./date');
const { foldText } = require('./text');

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

function filterTasks(tasks, filter) {
  const q = foldText(filter.q);
  return tasks.filter(t =>
    (q === '' || foldText(t.title).includes(q)) &&
    (filter.done === null || t.done === filter.done) &&
    (filter.assigneeId === null || t.assignee_id === filter.assigneeId) &&
    (filter.dueFrom === null || (t.due_date !== null && t.due_date >= filter.dueFrom)) &&
    (filter.dueTo === null || (t.due_date !== null && t.due_date <= filter.dueTo))
  );
}

module.exports = { parseTaskFilter, filterTasks };
