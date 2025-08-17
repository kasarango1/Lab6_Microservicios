const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

//Listar todos los productos
router.get('/', async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products); 
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//Crear producto
router.post('/', async (req, res) => {
    try {
        const { name, description, price, stock } = req.body;
        const newProduct = new Product({ name, description, price, stock});
        await newProduct.save();
        res.status(200).json(newProduct);
    } catch (error) {
      res.status(500).json({ error: error.message });  
    }
});

module.exports = router;