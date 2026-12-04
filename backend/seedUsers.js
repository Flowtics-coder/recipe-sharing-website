require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const USERS = [
  { name: 'Quản trị viên', email: 'admin@example.com', password: 'admin123', role: 'admin' },
  { name: 'Lan Anh', email: 'lan@example.com', password: '123456' },
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  for (const u of USERS) {
    if (await User.exists({ email: u.email })) { console.log('Đã có:', u.email); continue; }
    await User.create(u);
    console.log('Đã tạo:', u.email);
  }
  await mongoose.disconnect();
})();