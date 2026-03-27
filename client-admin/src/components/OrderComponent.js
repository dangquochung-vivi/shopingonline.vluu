import axios from 'axios';
import React, { Component } from 'react';
import MyContext from '../contexts/MyContext';

class Order extends Component {
  static contextType = MyContext;

  constructor(props) {
    super(props);
    this.state = {
      orders: [],
      order: null
    };
  }

  componentDidMount() {
    this.apiGetOrders();
  }

  // --- EVENTS ---
  trItemClick(item) {
    this.setState({ order: item });
  }

  lnkApproveClick(e, id) {
    e.stopPropagation(); // Ngăn sự kiện click lan ra thẻ <tr> (trItemClick)
    if (window.confirm('Are you sure to APPROVE this order?')) {
      this.apiPutOrderStatus(id, 'APPROVED');
    }
  }

  lnkCancelClick(e, id) {
    e.stopPropagation(); // Ngăn sự kiện click lan ra thẻ <tr>
    if (window.confirm('Are you sure to CANCEL this order?')) {
      this.apiPutOrderStatus(id, 'CANCELED');
    }
  }

  // --- APIS ---
  apiGetOrders() {
    const config = { headers: { 'x-access-token': this.context.token } };
    axios.get('/api/admin/orders', config).then((res) => {
      this.setState({ orders: res.data });
    });
  }

  apiPutOrderStatus(id, status) {
    const body = { status: status };
    const config = { headers: { 'x-access-token': this.context.token } };
    axios.put('/api/admin/orders/status/' + id, body, config).then((res) => {
      if (res.data) {
        this.apiGetOrders();
        this.setState({ order: null }); // Reset chi tiết đơn hàng sau khi cập nhật
      } else {
        alert('Cập nhật trạng thái thất bại!');
      }
    });
  }

  render() {
    const orders = this.state.orders.map((item) => (
      <tr key={item._id} className="datatable" onClick={() => this.trItemClick(item)}>
        <td>{item._id}</td>
        <td>{new Date(item.cdate).toLocaleString()}</td>
        <td>{item.customer.name}</td>
        <td>{item.customer.phone}</td>
        <td>{item.total.toLocaleString()}</td>
        <td>{item.status}</td>
        <td>
          {item.status === 'PENDING' ? (
            <div>
              <span className="link" onClick={(e) => this.lnkApproveClick(e, item._id)}>APPROVE</span>
              {" || "}
              <span className="link" onClick={(e) => this.lnkCancelClick(e, item._id)}>CANCEL</span>
            </div>
          ) : null}
        </td>
      </tr>
    ));

    let orderDetail = null;
    if (this.state.order) {
      const items = this.state.order.items.map((item, index) => (
        <tr key={item.product._id} className="datatable">
          <td>{index + 1}</td>
          <td>{item.product._id}</td>
          <td>{item.product.name}</td>
          <td>
            <img src={"data:image/jpg;base64," + item.product.image} width="70px" height="70px" alt="" />
          </td>
          <td>{item.product.price.toLocaleString()}</td>
          <td>{item.quantity}</td>
          <td>{(item.product.price * item.quantity).toLocaleString()}</td>
        </tr>
      ));

      orderDetail = (
        <div className="align-center" style={{ marginTop: '30px' }}>
          <h2 className="text-center">ORDER DETAIL</h2>
          <table className="datatable" border="1">
            <thead>
              <tr className="datatable">
                <th>No.</th>
                <th>Prod. ID</th>
                <th>Prod. name</th>
                <th>Image</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>{items}</tbody>
          </table>
        </div>
      );
    }

    return (
      <div className="p-4">
        <div className="align-center">
          <h2 className="text-center">ORDER LIST</h2>
          <table className="datatable" border="1">
            <thead>
              <tr className="datatable">
                <th>ID</th>
                <th>Creation date</th>
                <th>Cust. name</th>
                <th>Cust. phone</th>
                <th>Total</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>{orders}</tbody>
          </table>
        </div>
        {orderDetail}
      </div>
    );
  }
}

export default Order;