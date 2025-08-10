const fs = require('fs').promises;
const path = require('path');
const asyncErrorHandler = require('../middlewares/helpers/asyncErrorHandler');
const readProductsFromFile = require('../middlewares/helpers/readProductsFromFile');
const writeProductsToFile = require('../middlewares/helpers/writeProductsToFile');
const ErrorHandler = require('../utils/errorHandler');


exports.getAllProducts = asyncErrorHandler(async (req, res, next) => {
    const products = await readProductsFromFile();
    
    res.status(200).json({
        success: true,
        count: products.length,
        products
    });
});

exports.getProductById = asyncErrorHandler(async (req, res, next) => {
    const { id } = req.params;
    
    if (!id || id.trim() === '') {
        return res.status(400).json({
            success: false,
            message: "Product ID is required",
            error: "MISSING_ID"
        });
    }
    
    const products = await readProductsFromFile();
    
    const product = products.find(p => p.id === id);
    
    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found",
            error: "PRODUCT_NOT_FOUND",
            requestedId: id
        });
    }
    
    res.status(200).json({
        success: true,
        product
    });
});

exports.getProductsByCategory = asyncErrorHandler(async (req, res, next) => {
    const { category } = req.query;
    const products = await readProductsFromFile();
    
    let filteredProducts = products;
    
    if (category) {
        filteredProducts = products.filter(product => 
            product.category && product.category.toLowerCase() === category.toLowerCase()
        );
    }
    
    res.status(200).json({
        success: true,
        count: filteredProducts.length,
        category: category || 'all',
        products: filteredProducts
    });
});

exports.createProduct = asyncErrorHandler(async (req, res, next) => {
    const { title, imageUrl, description, price, category } = req.body;
    
    const errors = [];
    
    if (!title || typeof title !== 'string' || title.trim().length === 0) {
        errors.push("Title is required and must be a non-empty string");
    } else if (title.trim().length > 100) {
        errors.push("Title must be less than 100 characters");
    }
    
    if (!imageUrl || typeof imageUrl !== 'string' || imageUrl.trim().length === 0) {
        errors.push("Image URL is required and must be a non-empty string");
    } else {
        try {
            new URL(imageUrl.trim());
        } catch (error) {
            errors.push("Image URL must be a valid URL");
        }
    }
    
    if (!description || typeof description !== 'string' || description.trim().length === 0) {
        errors.push("Description is required and must be a non-empty string");
    } else if (description.trim().length > 500) {
        errors.push("Description must be less than 500 characters");
    }
    
    if (!price) {
        errors.push("Price is required");
    } else {
        const priceNum = parseFloat(price);
        if (isNaN(priceNum) || priceNum <= 0) {
            errors.push("Price must be a valid positive number");
        } else if (priceNum > 999999.99) {
            errors.push("Price must be less than 1,000,000");
        }
    }
    
    if (category && (typeof category !== 'string' || category.trim().length === 0)) {
        errors.push("Category must be a non-empty string if provided");
    } else if (category && category.trim().length > 50) {
        errors.push("Category must be less than 50 characters");
    }
    
    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: errors,
            error: "VALIDATION_ERROR"
        });
    }
    
    const products = await readProductsFromFile();
    
    const existingProduct = products.find(p => 
        p.title.toLowerCase().trim() === title.toLowerCase().trim()
    );
    
    if (existingProduct) {
        return res.status(409).json({
            success: false,
            message: "Product with this title already exists",
            error: "DUPLICATE_PRODUCT",
            existingProductId: existingProduct.id
        });
    }
    
    // Generate a unique ID
    const newId = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    
    const newProduct = {
        id: newId,
        title: title.trim(),
        imageUrl: imageUrl.trim(),
        description: description.trim(),
        price: parseFloat(price).toFixed(2),
        category: category ? category.trim() : 'General',
        createdAt: new Date().toISOString()
    };
    
    products.push(newProduct);
    
    const writeSuccess = await writeProductsToFile(products);
    
    if (!writeSuccess) {
        return res.status(500).json({
            success: false,
            message: "Failed to save product",
            error: "SAVE_ERROR"
        });
    }
    
    res.status(201).json({
        success: true,
        message: "Product created successfully",
        product: newProduct
    });
});

exports.getProducts = asyncErrorHandler(async (req, res, next) => {
    const { category } = req.query;
    const products = await readProductsFromFile();
    
    let filteredProducts = products;
    
    // Validate category parameter if provided
    if (category && (typeof category !== 'string' || category.trim().length === 0)) {
        return res.status(400).json({
            success: false,
            message: "Category parameter must be a non-empty string",
            error: "INVALID_CATEGORY"
        });
    }
    
    if (category) {
        filteredProducts = products.filter(product => 
            product.category && product.category.toLowerCase() === category.toLowerCase()
        );
    }
    
    res.status(200).json({
        success: true,
        count: filteredProducts.length,
        category: category || 'all',
        products: filteredProducts
    });
}); 