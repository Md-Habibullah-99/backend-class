import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import User from './models/User.js';
import Product from './models/Product.js';
import Order from './models/Order.js';

await connectDB();

await Order.deleteMany();
await User.deleteMany();
await Product.deleteMany();

await User.create([
  { name: 'Admin', email: 'admin@gadgetstore.local', password: 'admin123', role: 'admin' },
  { name: 'Alice', email: 'alice@example.com', password: 'alice123' },
]);

await Product.create([
  { name: 'Wireless Mouse', brand: 'Logi', price: 19.99, stock: 40, description: 'Small silent mouse' },
  { name: 'Mechanical Keyboard', brand: 'KeyPro', price: 74.5, stock: 18, description: 'Keyboard with backlight' },
  { name: 'Bluetooth Speaker', brand: 'Sonar', price: 39.99, stock: 25, description: 'Waterproof speaker' },
  { name: 'Smart Watch', brand: 'Pulse', price: 129.99, stock: 15, description: 'Tracks heart rate and sleep' },
  { name: 'USB-C Hub', brand: 'PortMax', price: 29.99, stock: 35, description: 'HDMI and USB ports' },
]);

console.log('Sample data added');
await mongoose.disconnect();
