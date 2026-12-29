// Chuẩn hóa chữ tiếng Việt để tìm kiếm (không phân biệt hoa thường, dấu, khoảng trắng thừa).
const { cleanTitle } = require('./input');

function foldText(text) {
  const clean = cleanTitle(text);
  if (clean === null) return '';
  return clean
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

module.exports = { foldText };
