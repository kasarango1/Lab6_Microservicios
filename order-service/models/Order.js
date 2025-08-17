const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId: String,
    username: String,

    products: [{ 
        productId: String, 
        name: String,
        quantity: Number,
        price: Number 
    }],
    total: Number,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);