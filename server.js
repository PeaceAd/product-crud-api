const express = require("express");
const { randomUUID } = require("crypto");

const app = express();
const PORT = 3000;

// Middleware to read JSON data
app.use(express.json());

// In-memory storage
let products = [];

// 1. CREATE A PRODUCT
app.post("/api/products", (req, res) => {
    const { name, price, description, category } = req.body;

    // Validate required fields
    if (!name || price === undefined || price === null) {
        return res.status(400).json({
            message: "Product name and price are required"
        });
    }

    if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            message: "Product name must be a valid string"
        });
    }

    if (typeof price !== "number" || price <= 0) {
        return res.status(400).json({
            message: "Price must be a positive number"
        });
    }

    const newProduct = {
        id: randomUUID(),
        name: name.trim(),
        price,
        description: description || "",
        category: category || ""
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product created successfully",
        product: newProduct
    });
});


// 2. GET ALL PRODUCTS
app.get("/api/products", (req, res) => {
    res.status(200).json({
        message: "Products retrieved successfully",
        total: products.length,
        products: products
    });
});


// 3. GET A PRODUCT BY ID
app.get("/api/products/:id", (req, res) => {
    const { id } = req.params;

    const product = products.find(item => item.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json({
        message: "Product retrieved successfully",
        product: product
    });
});


// 4. UPDATE A PRODUCT
app.put("/api/products/:id", (req, res) => {
    const { id } = req.params;
    const { name, price, description, category } = req.body;

    const productIndex = products.findIndex(
        item => item.id === id
    );

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    if (
        name !== undefined &&
        (typeof name !== "string" || !name.trim())
    ) {
        return res.status(400).json({
            message: "Name must be a valid string"
        });
    }

    if (
        price !== undefined &&
        (typeof price !== "number" || price <= 0)
    ) {
        return res.status(400).json({
            message: "Price must be a positive number"
        });
    }

    const updatedProduct = {
        ...products[productIndex],
        ...(name !== undefined && { name: name.trim() }),
        ...(price !== undefined && { price }),
        ...(description !== undefined && { description }),
        ...(category !== undefined && { category })
    };

    products[productIndex] = updatedProduct;

    res.status(200).json({
        message: "Product updated successfully",
        product: updatedProduct
    });
});


// 5. DELETE A PRODUCT
app.delete("/api/products/:id", (req, res) => {
    const { id } = req.params;

    const productIndex = products.findIndex(
        item => item.id === id
    );

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const deletedProduct = products.splice(productIndex, 1);

    res.status(200).json({
        message: "Product deleted successfully",
        product: deletedProduct[0]
    });
});


// Handle invalid routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});


// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});