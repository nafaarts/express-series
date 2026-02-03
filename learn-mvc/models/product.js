// const products = [];

const fs = require('fs');
const path = require('path');

const Cart = require('../models/cart');

const p = path.join(path.dirname(require.main.filename), 'data', 'products.json');

const getProductsFromFile = cb => {
    fs.readFile(p,  (err, data) => {
        cb(err ? [] : JSON.parse(data));
    })
}

class Product {
    constructor(id, name, imageUrl, price, description) {
        this.id = id;
        this.name = name;
        this.imageUrl = imageUrl;
        this.price = price;
        this.description = description;
    }

    save() {
        getProductsFromFile(products => {
            if (this.id) {
                const existingProductIndex = products.findIndex(
                    prod => prod.id === this.id
                );

                const updatedProduct = [ ...products ];
                updatedProduct[existingProductIndex] = this;

                fs.writeFile(p, JSON.stringify(updatedProduct, null, 2), (err) => {
                    console.log(err)
                });
            } else {
                this.id = Math.random().toString(36).substr(2, 8);
                products.push(this);
                fs.writeFile(p, JSON.stringify(products, null, 2), (err) => {
                    console.log(err)
                });
            }
        })
    }

    static deleteById(id) {
        getProductsFromFile(products => {
            const product = products.find(item => item.id === id);
            const updatedProduct = products.filter(c => c.id !== id);

            fs.writeFile(p, JSON.stringify(updatedProduct, null, 2), (err) => {
                if (!err) {
                    Cart.deleteProduct(id, product.price);
                }
            });
        })
    }

    static fetchAll(cb) {
        // return products;
        getProductsFromFile(cb)
    }

    static findById(id, cb) {
        getProductsFromFile(products => {
            const product = products.find(c => c.id === id);
            cb(product);
        })
    }
}

module.exports = Product