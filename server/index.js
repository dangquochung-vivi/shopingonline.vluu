const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const app = express();

const PORT = process.env.PORT || 3001;

// --- 1. MIDDLEWARES ---
// Tăng limit để upload ảnh sản phẩm (base64) không bị lỗi "Payload Too Large"
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));

// --- 2. APIS ---
app.get('/hello', (req, res) => {
  res.json({ message: 'Hello from server!' });
});

// Kết nối các route API
app.use('/api/admin', require('./api/admin.js'));
app.use('/api/customer', require('./api/customer.js'));

// --- 3. DEPLOYMENT (Static Files) ---

// Giao diện Admin: Truy cập qua domain.com/admin
app.use('/admin', express.static(path.resolve(__dirname, '../client-admin/build')));
app.get('/admin/*', (req, res) => {
  res.sendFile(path.resolve(__dirname, '../client-admin/build', 'index.html'));
});

// Giao diện Customer: Truy cập qua domain.com/ (Trang chủ)
// Lưu ý: Phải đặt dưới cùng để không ghi đè lên các API và Admin route
app.use('/', express.static(path.resolve(__dirname, '../client-customer/build')));
app.get('*', (req, res) => {
  res.sendFile(path.resolve(__dirname, '../client-customer/build', 'index.html'));
});

// --- 4. START SERVER ---
app.listen(PORT, () => {
  console.log(`==========================================`);
  console.log(`🚀 Server đang chạy tại Port: ${PORT}`);
  console.log(`🔗 Admin: http://localhost:${PORT}/admin`);
  console.log(`🔗 Customer: http://localhost:${PORT}/`);
  console.log(`==========================================`);
});