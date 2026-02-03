// const products = [];
const Product = require("../models/product");
const Cart = require("../models/cart");
const Order = require("../models/order");

exports.getIndex = (req, res) => {
    Product.findAll().then(products => {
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
    Product.findAll().then(products => {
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
    Product.findByPk(productId).then(product => {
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

exports.getCart = (req, res) => {
    req.user.getCart()
        .then(cart => {
            return cart.getProducts();
        })
        .then(products => {
            let cartTotalPrice = products.reduce((total, product) => {
                return total + (product.price * product.cartItem.quantity);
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

exports.postCart = (req, res) => {
    const { productId } = req.body;

    let fetchedCart;
    let newQuantity = 1;

    req.user.getCart()
        .then(cart => {
            fetchedCart = cart;
            return cart.getProducts({ where: { id: productId } });
        })
        .then(products => {
            let product;
            if (products.length > 0) {
                product = products[0];
            }

            if (product) {
                newQuantity = product.cartItem.quantity + 1;
                return product;
            }

            return Product.findByPk(productId);
        })
        .then(product => {
            return fetchedCart.addProduct(product, { through: { quantity: newQuantity } });
        })
        .then(() => res.redirect('/cart'))
        .catch(err => res.status(500).send(err));
}

exports.postCartDeleteProduct = (req, res) => {
    const productId = req.body.productId;

   req.user.getCart()
        .then(cart => {
            return cart.getProducts({ where: { id: productId } });
        })
       .then(products => {
           const product = products[0];
           return product.cartItem.destroy();
       })
       .then(() => {
           res.redirect('/cart');
       })
       .catch(err => res.status(500).send(err));
}

exports.getOrders = async (req, res) => {
    try {
        const orders = await req.user.getOrders({ include: ['products']});

        res.render('shop/orders', {
            pageTitle: 'Orders',
            path: '/orders',
            orders
        })
    } catch (err) {
        res.status(500).send(err)
    }
}

exports.postOrder = async (req, res) => {
    try {
        const cart = await req.user.getCart();
        const products = await cart.getProducts();

        const order = await req.user.createOrder();
        const newOrderItems = await order.addProducts(products.map(product => {
            product.orderItem = { quantity: product.cartItem.quantity };
            return product;
        }));

        // reset our cart.
        if (newOrderItems.length > 0) {
            await cart.setProducts(null);
        }

        res.redirect('/orders');
    } catch (e) {
        console.log('Error: ',e);
    }
}

exports.getCheckout = (req, res) => {
    res.render('shop/checkout', {
        pageTitle: 'Checkout',
        path: '/checkout',
    })
}