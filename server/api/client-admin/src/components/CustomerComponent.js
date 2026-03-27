import axios from 'axios';
import React, { Component } from 'react';
import MyContext from '../contexts/MyContext';

class Customer extends Component {
  static contextType = MyContext;

  constructor(props) {
    super(props);
    this.state = {
      customers: [],
      orders: [],
      order: null
    };
  }

  componentDidMount() {
    this.apiGetCustomers();
  }

  // --- Event Handlers ---
  trCustomerClick(item) {
    this.setState({ orders: [], order: null });
    this.apiGetOrdersByCustID(item._id);
  }

  trOrderClick(item) {
    this.setState({ order: item });
  }

  lnkEmailClick(e, item) {
    e.stopPropagation(); // QUAN TRỌNG: Ngăn không cho click vào dòng tr
    this.apiGetCustomerSendmail(item._id);
  }

  lnkDeactiveClick(e, item) {
    e.stopPropagation();
    if (window.confirm("Are you sure to DEACTIVE this customer?")) {
      this.apiPutCustomerDeactive(item._id, item.token);
    }
  }

  // --- API Calls ---
  apiGetCustomers() {
    const config = { headers: { 'x-access-token': this.context.token } };
    axios.get('/api/admin/customers', config).then((res) => {
      this.setState({ customers: res.data });
    });
  }

  apiGetOrdersByCustID(cid) {
    const config = { headers: { 'x-access-token': this.context.token } };
    axios.get('/api/admin/orders/customer/' + cid, config).then((res) => {
      this.setState({ orders: res.data });
    });
  }

  apiGetCustomerSendmail(id) {
    const config = { headers: { 'x-access-token': this.context.token } };
    axios.get('/api/admin/customers/sendmail/' + id, config).then((res) => {
      alert(res.data.message);
    });
  }

  apiPutCustomerDeactive(id, token) {
    const config = { headers: { 'x-access-token': this.context.token } };
    axios.put(`/api/admin/customers/deactive/${id}`, { token }, config).then((res) => {
      if (res.data) {
        this.apiGetCustomers(); // Tải lại danh sách sau khi deactive
      }
    });
  }

  render() {
    const customers = this.state.customers.map((item) => (
      <tr key={item._id} className="hover:bg-blue-50 cursor-pointer border-b transition-colors" onClick={() => this.trCustomerClick(item)}>
        <td className="p-3 text-sm font-mono text-gray-500">{item._id}</td>
        <td className="p-3 text-sm font-semibold">{item.username}</td>
        <td className="p-3 text-sm text-gray-400">••••••••</td>
        <td className="p-3 text-sm">{item.name}</td>
        <td className="p-3 text-sm">{item.phone}</td>
        <td className="p-3 text-sm">{item.email}</td>
        <td className="p-3 text-sm text-center">
          {item.active === 1 ? <span className="text-green-500">✔ Active</span> : <span className="text-red-500">✘ Inactive</span>}
        </td>
        <td className="p-3 text-sm text-center">
          {item.active === 0 ? (
            <button onClick={(e) => this.lnkEmailClick(e, item)} className="bg-blue-100 text-blue-600 px-3 py-1 rounded hover:bg-blue-200 transition-all">EMAIL</button>
          ) : (
            <button onClick={(e) => this.lnkDeactiveClick(e, item)} className="bg-red-100 text-red-600 px-3 py-1 rounded hover:bg-red-200 transition-all">DEACTIVE</button>
          )}
        </td>
      </tr>
    ));

    const orders = this.state.orders.map((item) => (
      <tr key={item._id} className="hover:bg-gray-50 cursor-pointer border-b" onClick={() => this.trOrderClick(item)}>
        <td className="p-3 text-sm">{item._id}</td>
        <td className="p-3 text-sm">{new Date(item.cdate).toLocaleString()}</td>
        <td className="p-3 text-sm font-semibold">{item.total.toLocaleString()}đ</td>
        <td className="p-3 text-sm italic text-blue-600">{item.status}</td>
      </tr>
    ));

    return (
      <div className="p-6 space-y-10">
        <div className="bg-white shadow-md rounded-lg p-4">
          <h2 className="text-2xl font-bold mb-4 text-gray-700 border-b pb-2">Danh Sách Khách Hàng</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 text-gray-600 uppercase text-xs">ID</th>
                  <th className="p-3 text-gray-600 uppercase text-xs">Username</th>
                  <th className="p-3 text-gray-600 uppercase text-xs">Password</th>
                  <th className="p-3 text-gray-600 uppercase text-xs">Name</th>
                  <th className="p-3 text-gray-600 uppercase text-xs">Phone</th>
                  <th className="p-3 text-gray-600 uppercase text-xs">Email</th>
                  <th className="p-3 text-gray-600 uppercase text-xs text-center">Status</th>
                  <th className="p-3 text-gray-600 uppercase text-xs text-center">Action</th>
                </tr>
              </thead>
              <tbody>{customers}</tbody>
            </table>
          </div>
        </div>

        {this.state.orders.length > 0 && (
          <div className="bg-white shadow-md rounded-lg p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-700 border-b pb-2">Lịch Sử Đơn Hàng</h2>
            <table className="w-full text-left border-collapse">
              <thead className="bg-blue-50">
                <tr>
                  <th className="p-3 text-gray-600 uppercase text-xs">ID</th>
                  <th className="p-3 text-gray-600 uppercase text-xs">Ngày tạo</th>
                  <th className="p-3 text-gray-600 uppercase text-xs">Tổng tiền</th>
                  <th className="p-3 text-gray-600 uppercase text-xs">Trạng thái</th>
                </tr>
              </thead>
              <tbody>{orders}</tbody>
            </table>
          </div>
        )}

        {this.state.order && (
          <div className="bg-white shadow-lg rounded-lg p-4 border-2 border-blue-200">
            <h2 className="text-xl font-bold mb-4 text-gray-700 border-b pb-2">Chi Tiết Đơn Hàng</h2>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 font-bold">
                  <td className="p-3">No.</td>
                  <td className="p-3">Sản phẩm</td>
                  <td className="p-3">Hình ảnh</td>
                  <td className="p-3 text-right">Giá</td>
                  <td className="p-3 text-center">SL</td>
                  <td className="p-3 text-right">Thành tiền</td>
                </tr>
              </thead>
              <tbody>
                {this.state.order.items.map((item, index) => (
                  <tr key={item.product._id} className="border-b">
                    <td className="p-3">{index + 1}</td>
                    <td className="p-3 font-medium">{item.product.name}</td>
                    <td className="p-3">
                      <img src={`data:image/jpg;base64,${item.product.image}`} className="w-16 h-16 rounded shadow-sm object-cover" alt="" />
                    </td>
                    <td className="p-3 text-right">{item.product.price.toLocaleString()}đ</td>
                    <td className="p-3 text-center">{item.quantity}</td>
                    <td className="p-3 text-right font-bold">{(item.product.price * item.quantity).toLocaleString()}đ</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }
}

export default Customer;