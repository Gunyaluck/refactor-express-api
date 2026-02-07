import { db } from "../utils/db.js"
import { ObjectId } from "mongodb"

const collection = db.collection("products");

const ProductRepository = {
    findAll: async (query = {}) => {
        return await collection.find(query).limit(10).toArray();
    },

    findById: async (id) => {
        return await collection.findOne({ _id: new ObjectId(id) });
    },

    create: async (productData) => {
        return await collection.insertOne(productData);
    },

    update: async (id, productData) => {
        return await collection.updateOne({ _id: new ObjectId(id) }, { $set: productData });
    },

    delete: async (id) => {
        return await collection.deleteOne({ _id: new ObjectId(id) });
    }

}

export default ProductRepository

// ✅ ควรใช้ projection เมื่อ:

// 1.document ใหญ่มาก
// 2.มี field หนัก ๆ เช่น:
//   -logs
//   -description ยาว
//   -blob

// 3.list API ที่เรียกบ่อย
// 4.performance สำคัญ