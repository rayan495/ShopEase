import Product from "../models/Product.js";

export async function getProducts(req, res) {
  try {
    const product = new Product();
    const products = await product.fetchAll();

    if (!products) {
      return res.status(404).json({ message: "No products found" });
    }

    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Fetching products failed" });
  }
}

export const getAddProduct = (req, res, next) => {
  try {
    res.status(200).json({ message: "Ready to add a new product" });
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
};

export async function addNewProduct(req, res) {
  try {
    const { title, price, description, quantity, imageUrl } = req.body;

    const existingProduct = await Product.findProductByTitle(title);
    if (existingProduct) {
      return res.status(400).json({ message: "Product already exists" });
    }

    const product = new Product(title, price, description, imageUrl, quantity);

    await product.save();

    res.status(201).json({ message: "Product added successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Adding product failed" });
  }
}

export async function deleteProduct(req, res) {
  try {
    const id = req.params.id;
    const product = new Product();

    const result = await product.deleteProductById(id);

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Product does not exist" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Deleting product failed" });
  }
}

export async function updateProduct(req, res) {
  try {
    const id = req.params.id;
    const { title, price, description, quantity, imageUrl } = req.body;

    // Check if a product exists with the same title AND a different _id.
    const existingProduct = await Product.findProductByTitle(title);
    if (existingProduct && existingProduct._id.toString() !== id) {
      return res
        .status(400)
        .json({ message: "Product with this title already exists" });
    }

    const product = new Product(
      title,
      price,
      description,
      imageUrl,
      quantity,
      id
    );

    const result = await product.updateProduct();

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Product does not exist" });
    }

    res.status(200).json({ message: "Product updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Updating product failed" });
  }
}
