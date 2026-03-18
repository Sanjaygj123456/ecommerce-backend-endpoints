const products = require('../products.json'); // or DB later

// GET all products
const getAllProducts = (req, res) => {
    res.status(200).json({
        success: true,
        count: products.length,
        data: products
    });
};

// GET product by ID
const getProductById = (req, res) => {
    const { id } = req.params;

    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    res.status(200).json(product);
};

// GET product by Slug
const getProductBySlug = (req, res) => {
    const { slug } = req.params;

    const product = products.find(p => p.slug === slug);

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    res.status(200).json(product);
};

// CREATE product
const createProduct = (req, res) => {
    const newProduct = {
        id: products.length + 1,
        ...req.body
    };

    products.push(newProduct);

    res.status(201).json({
        success: true,
        data: newProduct
    });
};

// UPDATE product
const updateProduct = (req, res) => {
    const { id } = req.params;

    const index = products.findIndex(p => p.id === parseInt(id));

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    products[index] = { ...products[index], ...req.body };

    res.status(200).json({
        success: true,
        data: products[index]
    });
};

// DELETE product
const deleteProduct = (req, res) => {
    const { id } = req.params;

    const index = products.findIndex(p => p.id === parseInt(id));

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    const deleted = products.splice(index, 1);

    res.status(200).json({
        success: true,
        data: deleted[0]
    });
};

module.exports = {
    getAllProducts,
    getProductById,
    getProductBySlug,
    createProduct,
    updateProduct,
    deleteProduct
};