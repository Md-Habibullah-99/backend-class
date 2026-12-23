import Order from '../models/Order.js';
import Product from '../models/Product.js';

export const createOrder = async (req, res) => {
  const { items } = req.body || {};

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ success: false, message: 'Cart is empty' });
  }

  const orderItems = [];
  let total = 0;

  for (const item of items) {
    const product = await Product.findById(item?.productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    orderItems.push({ product: product._id, quantity: item.quantity, price: product.price });
    total += product.price * item.quantity;
  }

  const order = await Order.create({
    user: req.user._id,
    items: orderItems,
    total: total.toFixed(2),
  });
  res.status(201).json({ success: true, data: order });
};

export const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .populate('items.product', 'name brand');
  res.json({ success: true, data: orders });
};
