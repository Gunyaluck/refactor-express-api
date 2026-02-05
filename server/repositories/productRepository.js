import { db } from "../utils/db.js";
import { ObjectId } from "mongodb";

async function findAll(query = {}) {
  return await db.collection("products").find(query).toArray();
}

async function findById(id) {
  return await db.collection("products").findOne({ _id: new ObjectId(id) });
}

async function create(productData) {
  return await db.collection("products").insertOne(productData);
}

async function update(id, productData) {
  return await db.collection("products").updateOne({ _id: new ObjectId(id) }, { $set: productData });
}

async function deleteProduct(id) {
  return await db.collection("products").deleteOne({ _id: new ObjectId(id) });
}

const ProductRepository = {
  findAll,  findById,
  create,
  update,
  delete: deleteProduct,
};

export default ProductRepository;