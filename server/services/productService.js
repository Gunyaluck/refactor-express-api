import ProductRepository from "../repositories/productRepository.js";

const ProductService = {
    getAllProducts: async (name, category) => {
        const query = {};
        if (name) {
            query.name = new RegExp(name, "i");//new RegExp(pattern, flags) (ไม่สนตัวพิมพ์เล็ก–ใหญ่)

        }
        if (category) {
            query.category = new RegExp(category, "i");
        }
        return await ProductRepository.findAll(query)
    },

    getProductById: async (id) => {
        return await ProductRepository.findById(id)
    },

    createProduct: async (productData) => {
        const productDataWithTineStamp = { ...productData, create_at: new Date() }
        return await ProductRepository.create(productDataWithTineStamp)
    },

    updateProduct: async (id, productData) => {
        const productDataWithTineStamp = { ...productData, modified_at: new Date() }
        return await ProductRepository.update(id, productData)
    }
}

export default ProductService