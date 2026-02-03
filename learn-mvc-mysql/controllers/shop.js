// const products = [];
const Product = require("../models/product");
const Cart = require("../models/cart");

exports.getIndex = (req, res) => {
    Product.fetchAll().then(([products]) => {
        res.render('shop/index', {
            pageTitle: 'Home',
            path: '/',
            products
        })
    })
    .catch(err => {
        res.status(500).send(err)
    });
}

exports.getProducts = (req, res) => {
    Product.fetchAll().then(([products]) => {
        res.render('shop/product-list', {
            pageTitle: 'Shop',
            path: '/products',
            products
        });
    })
    .catch(err => {
        res.status(500).send(err)
    });
}

exports.getProduct = (req, res) => {
    const productId = req.params.productId;
    Product.findById(productId).then(([product]) => {
        res.render('shop/product-detail', {
            pageTitle: product.name,
            path: '/products',
            product: product[0]
        });
    })
    .catch(err => {
        res.status(500).send(err)
    });
}

exports.getCart = (req, res) => {
    Cart.getCart(cart => {
        Product.fetchAll().then(([products]) => {
            const cartProducts = [];
            let cartTotalPrice = 0;

            for (let product of products) {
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
        .catch(err => {
            res.status(500).send(err)
        });
    })
}

exports.postCart = (req, res) => {
    const { productId } = req.body;
    Product.findById(productId)
    .then(([product]) => {
        Cart.addProduct(product[0].id, product[0].price);
    })
    .catch(err => console.log(err));

    res.redirect('/cart')
}

exports.postCartDeleteProduct = (req, res) => {
    const productId = req.body.productId;

    Product.findById(productId)
    .then(([product]) => {
        Cart.deleteProduct(product[0].id, product[0].price);
    })
    .catch(err => console.log(err));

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