const mongoose = require('mongoose');
require('../utils/MongooseUtil');
const Models = require('./Models');

const CustomerDAO = {
  // Tìm kiếm khách hàng theo Username hoặc Email (thường dùng khi Đăng ký/Login)
  async selectByUsernameOrEmail(username, email) {
    const query = { $or: [{ username: username }, { email: email }] };
    const customer = await Models.Customer.findOne(query);
    return customer;
  },

  // Thêm mới khách hàng
  async insert(customer) {
    // Mongoose sẽ tự động tạo _id nếu bạn không truyền vào
    const result = await Models.Customer.create(customer);
    return result;
  },

  // Kích hoạt tài khoản (Active qua Token)
  async active(_id, token, active) {
    const query = { _id: _id, token: token };
    const newvalues = { active: active };
    // { new: true } để trả về dữ liệu sau khi đã cập nhật
    const result = await Models.Customer.findOneAndUpdate(query, newvalues, { new: true });
    return result;
  },

  // Tìm kiếm theo Username và Password (thường dùng khi Login)
  async selectByUsernameAndPassword(username, password) {
    const query = { username: username, password: password };
    const customer = await Models.Customer.findOne(query);
    return customer;
  },

  // Cập nhật thông tin khách hàng
  async update(customer) {
    const { _id, username, password, name, phone, email } = customer;
    const newvalues = { username, password, name, phone, email };
    
    const result = await Models.Customer.findByIdAndUpdate(
      _id, 
      { $set: newvalues }, 
      { new: true }
    );
    return result;
  },

  // Lấy danh sách tất cả khách hàng
  async selectAll() {
    const customers = await Models.Customer.find({}).exec();
    return customers;
  },

  // Lấy thông tin chi tiết 1 khách hàng theo ID
  async selectByID(_id) {
    const customer = await Models.Customer.findById(_id).exec();
    return customer;
  }
};

module.exports = CustomerDAO;