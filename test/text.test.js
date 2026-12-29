const test = require('node:test');
const assert = require('node:assert/strict');
const { foldText } = require('../src/utils/text');

test('foldText: bỏ khoảng trắng thừa, đổi chữ thường và bỏ dấu tiếng Việt (tiêu chí 2, 3, 5)', () => {
  assert.equal(foldText('  ĐĂNG   Nhập '), 'dang nhap');
  assert.equal(foldText('Gửi báo cáo tuần'), 'gui bao cao tuan');
});

test('foldText: đổi chữ đ và Đ thành d (tiêu chí 4)', () => {
  assert.equal(foldText('Đặt phòng họp tầng 3'), 'dat phong hop tang 3');
  assert.equal(foldText('đăng nhập'), 'dang nhap');
});

test('foldText: chuỗi rỗng, chỉ khoảng trắng hoặc không phải chuỗi trả về rỗng (tiêu chí 6)', () => {
  assert.equal(foldText(''), '');
  assert.equal(foldText('   \t  '), '');
  assert.equal(foldText(undefined), '');
  assert.equal(foldText(null), '');
});
