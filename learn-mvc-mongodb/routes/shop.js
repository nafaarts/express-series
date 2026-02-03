const Router = require('express').Router();

const {
    getIndex,
    getProducts,
    getProduct,
    getCart,
    postCart,
    getCheckout,
    getOrders,
    postCartDeleteProduct,
    postOrder
} = require('../controllers/shop');

Router.get('/', getIndex)

Router.get('/products', getProducts)

Router.get('/products/:productId', getProduct)

Router.get('/orders', getOrders)

Router.get('/cart', getCart)

Router.post('/cart', postCart)

Router.post('/cart-delete-product', postCartDeleteProduct)

Router.post('/create-order', postOrder);

// Router.get('/checkout', getCheckout)

module.exports = Router