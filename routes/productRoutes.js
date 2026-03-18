const express = require('express');
const router = express.Router();

const {
    getAllProducts,
    getProductById,
    getProductBySlug,
    createProduct,
    updateProduct,
    deleteProduct
} = require('../controllers/productController');

// GET
router.get('/', getAllProducts);
router.get('/id/:id', getProductById);
router.get('/slug/:slug', getProductBySlug);

// POST
router.post('/', createProduct);

// PUT
router.put('/:id', updateProduct);

// DELETE
router.delete('/:id', deleteProduct);

module.exports = router;