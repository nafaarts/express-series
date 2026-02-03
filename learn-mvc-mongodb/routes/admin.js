const Router = require('express').Router();

const { getAddProduct, postAddProduct, getProducts, getEditProduct, postEditProduct, postDeleteProduct } = require('../controllers/admin');

Router.get('/products', getProducts);

Router.get('/add-product', getAddProduct);

Router.post('/add-product', postAddProduct);

Router.get('/edit-product/:productId', getEditProduct);
//
Router.post('/edit-product', postEditProduct);
//
Router.post('/delete-product', postDeleteProduct)

module.exports =  Router;