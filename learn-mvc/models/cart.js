const fs = require('fs');
const path = require('path');

const p = path.join(path.dirname(require.main.filename), 'data', 'cart.json');

module.exports = class Cart {
    static addProduct(id, price) {
        fs.readFile(p, (err, data) => {
            let cart = { products: [], totalPrice: 0 }
            // fetch the previous cart
            if (!err) {
                cart = JSON.parse(data)
            }

            // Analyze the cart -> find existing product
            const existingProductIndex = cart.products.findIndex(item => item.id === id);
            const existingProduct = cart.products[existingProductIndex];

            // add new product / increase quantity
            let updatedProduct;
            if (existingProduct) {
                updatedProduct = { ...existingProduct }
                updatedProduct.qty = updatedProduct.qty + 1;

                cart.products = [...cart.products];
                cart.products[existingProductIndex] = updatedProduct;
            } else {
                updatedProduct = { id, qty: 1 }

                cart.products = [...cart.products, updatedProduct];
            }

            cart.totalPrice = cart.totalPrice + +price

            // write json data
            fs.writeFile(p, JSON.stringify(cart, null, 2), (err) => {
                console.log(err)
            })
        })
    }

    static deleteProduct(id, productPrice) {
        fs.readFile(p, (err, data) => {
            if (err) {
                return;
            }

            const updatedCart = { ...JSON.parse(data) };
            const product = updatedCart.products.find(item => item.id === id);
            if (!product) {
                return;
            }

            const productQty = product.qty;

            updatedCart.products = updatedCart.products.filter(item => item.id !== id);
            updatedCart.totalPrice = updatedCart.totalPrice - (productPrice * productQty);

            fs.writeFile(p, JSON.stringify(updatedCart, null, 2), (err) => {
                console.log(err)
            })
        })
    }

    static getCart(cb) {
        fs.readFile(p, (err, data) => {
            const cart = JSON.parse(data);
            if (err) {
                cb(null)
            } else {
                cb(cart)
            }
        });
    }
}