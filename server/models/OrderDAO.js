const mongoose = require('mongoose');
const Models = require('./Models');
require('../utils/MongooseUtil');

const OrderDAO = {
  // Thêm đơn hàng mới
  async insert(order) {
    // Mongoose tự động tạo _id, nhưng nếu bạn muốn gán thủ công từ tham số order thì vẫn giữ nguyên logic này
    const result = await Models.Order.create(order);
    return result;
  },

  // Lấy danh sách đơn hàng của một khách hàng cụ thể
  async selectByCustID(_cid) {
    const query = { 'customer._id': _cid };
    const orders = await Models.Order.find(query).exec();
    return orders;
  },

  // Lấy tất cả đơn hàng, sắp xếp theo ngày tạo (mới nhất lên đầu)
  async selectAll() {
    const query = {};
    const mysort = { cdate: -1 }; 
    const orders = await Models.Order.find(query).sort(mysort).exec();
    return orders;
  },

  // Cập nhật trạng thái đơn hàng (ví dụ: 'APPROVED', 'CANCELED', 'SHIPPED')
  async update(_id, newStatus) {
    const newvalues = { status: newStatus };
    // { new: true } để trả về dữ liệu sau khi đã cập nhật thành công
    const result = await Models.Order.findByIdAndUpdate(_id, newvalues, { new: true });
    return result;
  }
};

module.exports = OrderDAO;