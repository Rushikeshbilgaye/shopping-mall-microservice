const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

// Health check
app.get("/", (req, res) => {
    res.json({
        message: "Shopping Mall Backend is running"
    });
});

// Products API
app.get("/api/products", (req, res) => {
    const products = [
        {
            id: 1,
            name: "Laptop",
            price: 55000
        },
        {
            id: 2,
            name: "Smartphone",
            price: 25000
        },
        {
            id: 3,
            name: "Headphones",
            price: 3000
        }
    ];

    res.json(products);
});

// User API
app.post("/api/users", (req, res) => {

    const { name, email } = req.body;

    res.json({
        message: "User registered successfully",
        user: {
            name: name,
            email: email
        }
    });
});

// Order API
app.post("/api/orders", (req, res) => {

    const { productId, quantity } = req.body;

    res.json({
        message: "Order created successfully",
        productId: productId,
        quantity: quantity
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Backend running on port ${PORT}`);
});
