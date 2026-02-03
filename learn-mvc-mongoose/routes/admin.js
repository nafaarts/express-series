const Router = require('express').Router();

const { getAddProduct, postAddProduct, getProducts, getEditProduct, postEditProduct, postDeleteProduct } = require('../controllers/admin');
const { isAuthenticated } = require("../middleware/auth");

Router.get('/products', isAuthenticated, getProducts);

Router.get('/add-product', isAuthenticated, getAddProduct);

Router.post('/add-product', isAuthenticated, postAddProduct);

Router.get('/edit-product/:productId', isAuthenticated, getEditProduct);

Router.post('/edit-product', isAuthenticated, postEditProduct);

Router.post('/delete-product', isAuthenticated, postDeleteProduct)

module.exports =  Router;