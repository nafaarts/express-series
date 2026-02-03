const Product = require("../models/product");
const Order = require("../models/order");

exports.getIndex = (req, res) => {
    Product.find().then(products => {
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
    Product.find().then(products => {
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
    req.session.user
        .populate('cart.items.productId')
        .then(user => {
            const products = user.cart.items;

            let cartTotalPrice = products.reduce((total, product) => {
                return total + (product.productId.price * product.quantity);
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
        await req.session.user.addToCart(product);

        res.redirect('/cart');
    } catch (err) {
        console.log(err)
        res.status(500).send(err)
    }
}

exports.postCartDeleteProduct = async (req, res) => {
    try {
        const { productId } = req.body;

        await req.session.user.removeFromCart(productId);

        res.redirect('/cart');
    } catch (err) {
        res.status(500).send(err)
    }
}

exports.getOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            "user.userId": req.session.userId
        });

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
        const user = await req.session.user.populate('cart.items.productId')

        const products = user.cart.items.map(product => {
            return {
                product: { ...product.productId._doc },
                quantity: product.quantity,
            }
        });

        // create new order.
        const order = new Order({
            user: {
                name: req.session.user.name,
                userId: req.session.user,
            },
            products
        })
        await order.save()

        // clearing the cart.
        await req.session.user.clearCart();

        res.redirect('/cart');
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