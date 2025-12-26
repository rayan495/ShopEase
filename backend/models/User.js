import { ObjectId } from "mongodb";
import { getDb } from "../util/database.js";

class User {
  constructor(
    username,
    email,
    password,
    cart = { items: [] },
    role = "user",
    _id = null
  ) {
    this.username = username;
    this.email = email;
    this.password = password;
    this.cart = cart;
    this.role = role;

    this._id = _id && ObjectId.isValid(_id) ? new ObjectId(_id) : null;

    this.createdAt = new Date();
  }

  async save() {
    const db = getDb();

    try {
      const result = await db.collection("users").insertOne({
        username: this.username,
        email: this.email,
        password: this.password,
        cart: this.cart,
        role: this.role,
        createdAt: this.createdAt,
      });
      this._id = result.insertedId;
      return result;
    } catch (error) {
      throw new Error("Creating user failed");
    }
  }

  static async findByEmail(email) {
    const db = getDb();
    try {
      const user = await db.collection("users").findOne({ email });
      if (!user) return null;
      return new User(
        user.username,
        user.email,
        user.password,
        user.cart,
        user.role || "user",
        user._id
      );
    } catch (error) {
      throw new Error("Finding user by email failed");
    }
  }

  static async findById(id) {
    const db = getDb();
    try {
      const objectId = new ObjectId(id);
      const user = await db.collection("users").findOne({ _id: objectId });
      if (!user) return null;
      return new User(
        user.username,
        user.email,
        user.password,
        user.cart,
        user.role || "user",
        user._id
      );
    } catch (error) {
      throw new Error("Finding user by id failed");
    }
  }

  async addToCart(product) {
    const db = getDb();

    const cartProductIndex = this.cart.items.findIndex(
      (item) => item.productId.toString() === product._id.toString()
    );

    const updatedCartItems = [...this.cart.items];

    if (cartProductIndex >= 0) {
      updatedCartItems[cartProductIndex].quantity += 1;
    } else {
      updatedCartItems.push({
        productId: new ObjectId(product._id),
        quantity: 1,
      });
    }

    this.cart.items = updatedCartItems;

    try {
      await db
        .collection("users")
        .updateOne({ _id: this._id }, { $set: { cart: this.cart } });
    } catch (error) {
      throw new Error("Updating cart failed");
    }
  }

  async deleteItemFromCart(productId) {
    const db = getDb();

    const updatedCartItems = this.cart.items.filter(
      (item) => item.productId.toString() !== productId.toString()
    );

    this.cart.items = updatedCartItems;

    try {
      await db
        .collection("users")
        .updateOne({ _id: this._id }, { $set: { cart: this.cart } });
    } catch (error) {
      throw new Error("Deleting item from cart failed");
    }
  }

  async addOrder() {
    const db = getDb();

    try {
      // Get full product details for each cart item
      const productIds = this.cart.items.map((item) => item.productId);
      const products = await db
        .collection("products")
        .find({ _id: { $in: productIds } })
        .toArray();

      const orderItems = this.cart.items.map((item) => {
        const product = products.find(
          (p) => p._id.toString() === item.productId.toString()
        );
        return {
          product: {
            _id: product._id,
            title: product.title,
            price: product.price,
            imageUrl: product.imageUrl,
          },
          quantity: item.quantity,
        };
      });

      const order = {
        items: orderItems,
        user: {
          _id: this._id,
          name: this.username,
        },
        createdAt: new Date(),
      };

      await db.collection("orders").insertOne(order);

      // Clear cart
      this.cart.items = [];
      await db
        .collection("users")
        .updateOne({ _id: this._id }, { $set: { cart: this.cart } });
    } catch (error) {
      throw new Error("Creating order failed");
    }
  }

  async getOrders() {
    const db = getDb();

    try {
      const orders = await db
        .collection("orders")
        .find({ "user._id": this._id })
        .toArray();

      return orders;
    } catch (error) {
      throw new Error("Fetching orders failed");
    }
  }

  async getCart() {
    const db = getDb();

    try {
      const productIds = this.cart.items.map((item) => item.productId);

      if (productIds.length === 0) {
        return [];
      }

      const products = await db
        .collection("products")
        .find({ _id: { $in: productIds } })
        .toArray();

      const cartProducts = products.map((product) => {
        const cartItem = this.cart.items.find(
          (item) => item.productId.toString() === product._id.toString()
        );
        return {
          ...product,
          quantity: cartItem.quantity,
        };
      });

      return cartProducts;
    } catch (error) {
      throw new Error("Fetching cart failed");
    }
  }
}

export default User;
