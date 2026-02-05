import ProductRepository from "../repositories/productRepository.js";

async function getAllProducts({ keywords, category, limit = 10 } = {}) {
  const query = {};
  if (keywords) {
    query.name = new RegExp(keywords, "i");
  }
  if (category) {
    query.category = new RegExp(category, "i");
  }

  return await ProductRepository.findAll(query, limit);
}

async function getProductById(id) {
  return await ProductRepository.findById(id);
}

async function createProduct(productData) {
  productData.created_at = new Date();
  return await ProductRepository.create(productData);
}

async function updateProduct(id, productData) {
  productData.modified_at = new Date();
  return await ProductRepository.update(id, productData);
}

async function deleteProduct(id) {
  return await ProductRepository.delete(id);
}

const ProductService = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};

export default ProductService;

