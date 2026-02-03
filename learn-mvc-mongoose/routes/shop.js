const Router = require('express').Router();

const { getIndex, getProducts, getProduct, getCart, postCart, getCheckout, getOrders, postCartDeleteProduct, postOrder } = require('../controllers/shop');
const { isAuthenticated } = require("../middleware/auth");

Router.get('/', getIndex)

Router.get('/products', getProducts)

Router.get('/products/:productId', getProduct)

Router.get('/orders', isAuthenticated, getOrders)

Router.get('/cart', isAuthenticated, getCart)

Router.post('/cart', isAuthenticated, postCart)

Router.post('/cart-delete-product', isAuthenticated, postCartDeleteProduct)

Router.post('/create-order', isAuthenticated, postOrder);

// Router.get('/checkout', getCheckout)

module.exports = Router