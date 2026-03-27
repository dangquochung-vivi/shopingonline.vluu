const express = require('express');
const router = express.Router();

// Utils
const JwtUtil = require('../utils/JwtUtil');
const EmailUtil = require('../utils/EmailUtil');

// DAOs
const AdminDAO = require('../models/AdminDAO');
const CategoryDAO = require('../models/CategoryDAO');
const ProductDAO = require('../models/ProductDAO');
const OrderDAO = require('../models/OrderDAO');
const CustomerDAO = require('../models/CustomerDAO');

// --- LOGIN & AUTH ---
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (username && password) {
    const admin = await AdminDAO.selectByUsernameAndPassword(username, password);
    if (admin) {
      const token = JwtUtil.genToken();
      return res.json({ success: true, message: 'Authentication successful', token });
    }
    return res.json({ success: false, message: 'Incorrect username or password' });
  }
  res.json({ success: false, message: 'Please input username and password' });
});

router.get('/token', JwtUtil.checkToken, (req, res) => {
  const token = req.headers['x-access-token'] || req.headers['authorization'];
  res.json({ success: true, message: 'Token is valid', token });
});

// --- CATEGORY ---
router.get('/categories', JwtUtil.checkToken, async (req, res) => {
  const categories = await CategoryDAO.selectAll();
  res.json(categories);
});

router.post('/categories', JwtUtil.checkToken, async (req, res) => {
  const { name } = req.body;
  const result = await CategoryDAO.insert({ name });
  res.json(result);
});

router.put('/categories/:id', JwtUtil.checkToken, async (req, res) => {
  const _id = req.params.id;
  const { name } = req.body;
  const result = await CategoryDAO.update({ _id, name });
  res.json(result);
});

router.delete('/categories/:id', JwtUtil.checkToken, async (req, res) => {
  const result = await CategoryDAO.delete(req.params.id);
  res.json(result);
});

// --- PRODUCT ---
router.get('/products', JwtUtil.checkToken, async (req, res) => {
  const noProducts = await ProductDAO.selectByCount();
  const sizePage = 4;
  const noPages = Math.ceil(noProducts / sizePage);
  const curPage = req.query.page ? parseInt(req.query.page) : 1;
  const skip = (curPage - 1) * sizePage;
  
  const products = await ProductDAO.selectBySkipLimit(skip, sizePage);
  res.json({ products, noPages, curPage });
});

router.post('/products', JwtUtil.checkToken, async (req, res) => {
  const { name, price, category: cid, image } = req.body;
  const category = await CategoryDAO.selectByID(cid);
  const product = { name, price, image, category, cdate: new Date().getTime() };
  const result = await ProductDAO.insert(product);
  res.json(result);
});

router.put('/products/:id', JwtUtil.checkToken, async (req, res) => {
  const _id = req.params.id;
  const { name, price, category: cid, image } = req.body;
  const category = await CategoryDAO.selectByID(cid);
  const product = { _id, name, price, image, category, cdate: new Date().getTime() };
  const result = await ProductDAO.update(product);
  res.json(result);
});

router.delete('/products/:id', JwtUtil.checkToken, async (req, res) => {
  const result = await ProductDAO.delete(req.params.id);
  res.json(result);
});

// --- CUSTOMER ---
router.get('/customers', JwtUtil.checkToken, async (req, res) => {
  const customers = await CustomerDAO.selectAll();
  res.json(customers);
});

// Vô hiệu hóa/Kích hoạt tài khoản khách hàng
router.put('/customers/deactive/:id', JwtUtil.checkToken, async (req, res) => {
  const _id = req.params.id;
  const { token } = req.body;
  // active = 0 (Deactive), active = 1 (Active)
  const result = await CustomerDAO.active(_id, token, 0); 
  res.json(result);
});

// Gửi lại email kích hoạt
router.get('/customers/sendmail/:id', JwtUtil.checkToken, async (req, res) => {
  const _id = req.params.id;
  const cust = await CustomerDAO.selectByID(_id);
  if (cust) {
    const send = await EmailUtil.send(cust.email, cust._id, cust.token);
    return res.json({ success: send, message: send ? 'Please check email' : 'Email failure' });
  }
  res.json({ success: false, message: 'Customer does not exist' });
});

// --- ORDER ---
router.get('/orders', JwtUtil.checkToken, async (req, res) => {
  const orders = await OrderDAO.selectAll();
  res.json(orders);
});

router.put('/orders/status/:id', JwtUtil.checkToken, async (req, res) => {
  const _id = req.params.id;
  const { status } = req.body;
  const result = await OrderDAO.update(_id, status);
  
  if (result) {
    res.json({ success: true, message: 'Update status successful', result });
  } else {
    res.json({ success: false, message: 'Update status failed' });
  }
});

router.get('/orders/customer/:cid', JwtUtil.checkToken, async (req, res) => {
  const _cid = req.params.cid;
  const orders = await OrderDAO.selectByCustID(_cid);
  res.json(orders);
});

module.exports = router;