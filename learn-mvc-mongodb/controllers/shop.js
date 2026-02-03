const Product = require("../models/product");
// const Order = require("../models/order");

exports.getIndex = (req, res) => {
    Product.fetchAll().then(products => {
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
    Product.fetchAll().then(products => {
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
    Product.findById(productId).then(product => {
        res.render('shop/product-detail', {
            pageTitle: product.name,
            path: '/products',
            product: product
        });
    })
    .catch(err => {
        res.status(500).send(err)
    });
}

exports.getCart = async (req, res) => {
    req.user.getCart()
        .then(products => {
            let cartTotalPrice = products.reduce((total, product) => {
                return total + (product.price * product.quantity);
            }, 0);

            res.render('shop/cart', {
                pageTitle: 'Cart',
                path: '/cart',
                products,
                totalPrice: cartTotalPrice,
            })
        })
        .catch(err => {
            res.status(500).send(err)
        })
}

exports.postCart = async (req, res) => {
    try {
        const { productId } = req.body;

        const product = await Product.findById(productId)
        await req.user.addToCart(product);

        res.redirect('/cart');
    } catch (err) {
        console.log(err)
        res.status(500).send(err)
    }
}

exports.postCartDeleteProduct = async (req, res) => {
    try {
        const { productId } = req.body;

        await req.user.deleteProductFromCart(productId);

        res.redirect('/cart');
    } catch (err) {
        res.status(500).send(err)
    }
}

exports.getOrders = async (req, res) => {
    try {
        const orders = await req.user.getOrders()

        res.render('shop/orders', {
            pageTitle: 'Orders',
            path: '/orders',
            orders: orders
        })
    } catch (err) {
        res.status(500).send(err)
    }
}

exports.postOrder = async (req, res) => {
    try {
        await req.user.createOrder()

        res.redirect('/orders');
    } catch (err) {
        res.status(500).send(err)
    }
}

exports.getCheckout = (req, res) => {
    res.render('shop/checkout', {
        pageTitle: 'Checkout',
        path: '/checkout',
    })
}