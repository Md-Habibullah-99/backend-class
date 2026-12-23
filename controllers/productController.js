import Product from '../models/Product.js';

const notFound = (res) => res.status(404).json({ success: false, message: 'Product not found' });

export const getProducts = async (req, res) => {
  const products = await Product.find();
  res.json({ success: true, data: products });
};

export const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return notFound(res);
  res.json({ success: true, data: product });
};

export const createProduct = async (req, res) => {
  const product = await Product.create(req.body || {});
  res.status(201).json({ success: true, data: product });
};

export const updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body || {}, {
    returnDocument: 'after',
    runValidators: true,
  });
  if (!product) return notFound(res);
  res.json({ success: true, data: product });
};

export const deleteProduct = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return notFound(res);
  res.json({ success: true, message: 'Product deleted' });
};
