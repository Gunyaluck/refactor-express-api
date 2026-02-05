import ProductService from "../servies/productService.js";
import { toProductInputDto, toProductOutputDto } from "../dtos/productDto.js";

async function getAllProducts(req, res) {
  try {
    const allProducts = await ProductService.getAllProducts({
      keywords: req.query.keywords,
      category: req.query.category,
      limit: 10,
    });
    return res.json({ data: allProducts });
  } catch (error) {
    return res.json({ message: `${error}` });
  }
}

async function getProductById(req, res) {
  try {
    const productById = await ProductService.getProductById(req.params.id);
    return res.json({ data: productById });
  } catch (error) {
    return res.json({ message: `${error}` });
  }
}

async function createProduct(req, res) {
  try {
    const inputDto = toProductInputDto(req.body);
    const { insertedId, createdProduct } = await ProductService.createProduct(
      inputDto
    );
    const output = createdProduct ? toProductOutputDto(createdProduct) : null;
    return res.json({
      message: `Product Id ${insertedId} has been created successfully`,
      data: output,
    });
  } catch (error) {
    return res.json({ message: `${error}` });
  }
}

async function updateProduct(req, res) {
  try {
    const inputDto = toProductInputDto(req.body);
    const { productId, updatedProduct } = await ProductService.updateProduct(
      req.params.id,
      inputDto
    );
    const output = updatedProduct ? toProductOutputDto(updatedProduct) : null;
    return res.json({
      message: `Movie record ${productId} has been updated successfully`,
      data: output,
    });
  } catch (error) {
    return res.json({ message: `${error}` });
  }
}

async function deleteProduct(req, res) {
  try {
    const { productId } = await ProductService.deleteProduct(req.params.id);

    return res.json({
      message: `Movie record ${productId} has been deleted successfully`,
    });
  } catch (error) {
    return res.json({ message: `${error}` });
  }
}

const ProductController = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};

export default ProductController;
