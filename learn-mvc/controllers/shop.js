// const products = [];
const Product = require("../models/product");
const Cart = require("../models/cart");

exports.getIndex = (req, res) => {
    Product.fetchAll((products) => {
        res.render('shop/index', {
            pageTitle: 'Home',
            path: '/',
            products
        })
    })
}

exports.getProducts = (req, res) => {
    Product.fetchAll((products) => {
        res.render('shop/product-list', {
            pageTitle: 'Shop',
            path: '/products',
            products
        });
    });
}

exports.getProduct = (req, res) => {
    const productId = req.params.productId;
    Product.findById(productId, (product) => {
        res.render('shop/product-detail', {
            pageTitle: product.name,
            path: '/products',
            product
        });
    })
}

exports.getCart = (req, res) => {
   Cart.getCart(cart => {
       Product.fetchAll(products => {
           const cartProducts = [];
           let cartTotalPrice = 0;

           for (product of products) {
               const existingProduct = cart.products.find(prod => prod.id === product.id);
               if (existingProduct) {
                   cartProducts.push({
                       data : product,
                       qty  : existingProduct.qty,
                   });

                   cartTotalPrice += (product.price * existingProduct.qty);
               }
           }

           res.render('shop/cart', {
               pageTitle: 'Cart',
               path: '/cart',
               products: cartProducts,
               totalPrice: cartTotalPrice,
           })
       })
   })
}

exports.postCart = (req, res) => {
    const { productId } = req.body;
    Product.findById(productId, (product) => {
        Cart.addProduct(product.id, product.price);
    })
    res.redirect('/cart')
}

exports.postCartDeleteProduct = (req, res) => {
    const productId = req.body.productId;

    Product.findById(productId, (product) => {
        Cart.deleteProduct(product.id, product.price);
    });

    res.redirect('/cart');
}

exports.getOrders = (req, res) => {
    res.render('shop/orders', {
        pageTitle: 'Orders',
        path: '/orders',
    })
}

exports.getCheckout = (req, res) => {
    res.render('shop/checkout', {
        pageTitle: 'Checkout',
        path: '/checkout',
    })
}