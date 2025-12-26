import { ObjectId } from "mongodb";
import { getDb } from "../util/database.js";

class Product {
  constructor(title, price, description, imageUrl, quantity = 0, id = null) {
    this.title = title;
    this.price = price;
    this.description = description;
    this.imageUrl = imageUrl;
    this.quantity = quantity;
    this._id = id ? new ObjectId(id) : null;
  }

  async save() {
    const db = getDb();

    try {
      const result = await db.collection("products").insertOne({
        title: this.title,
        price: this.price,
        description: this.description,
        imageUrl: this.imageUrl,
        quantity: this.quantity,
      });
      return result;
    } catch (error) {
      throw new Error("Creating product failed");
    }
  }

  async fetchAll() {
    const db = getDb();

    try {
      const products = await db.collection("products").find().toArray();
      return products.length > 0 ? products : null;
    } catch (error) {
      throw new Error("Fetching products failed");
    }
  }

  async findProductById(productId) {
    const db = getDb();
    const objectId = new ObjectId(productId);

    try {
      const product = await db
        .collection("products")
        .findOne({ _id: objectId });
      return product;
    } catch (error) {
      throw new Error("Finding product by ID failed");
    }
  }

  async deleteProductById(productId) {
    const db = getDb();
    const objectId = new ObjectId(productId);
    try {
      const result = await db
        .collection("products")
        .deleteOne({ _id: objectId });
      return result;
    } catch (error) {
      throw new Error("Deleting product by ID failed");
    }
  }

  async updateProduct() {
    if (!this._id) throw new Error("Product ID is missing for update");

    const db = getDb();
    try {
      const result = await db.collection("products").updateOne(
        { _id: this._id },
        {
          $set: {
            title: this.title,
            description: this.description,
            price: this.price,
            imageUrl: this.imageUrl,
            quantity: this.quantity,
          },
        }
      );
      return result;
    } catch (error) {
      throw new Error("Updating product failed");
    }
  }

  static async findProductByTitle(title) {
    const db = getDb();
    try {
      const product = await db.collection("products").findOne({ title });
      return product;
    } catch (error) {
      throw new Error("Finding product by title failed");
    }
  }
}

export default Product;
