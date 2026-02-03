// database
const db = require('../utils/database');

const Cart = require('../models/cart');

class Product {
    constructor(id, name, imageUrl, price, description) {
        this.id = id;
        this.name = name;
        this.imageUrl = imageUrl;
        this.price = price;
        this.description = description;
    }

    save() {
        if (this.id) {
            return db.execute("UPDATE products SET name = ?, imageUrl = ?, price = ?, description = ? WHERE id = ?", [
                this.name, this.imageUrl, this.price, this.description, this.id
            ]);
        } else {
            return db.execute("INSERT INTO products (name, imageUrl, price, description) VALUES (?, ?, ?, ?)", [
                this.name, this.imageUrl, this.price, this.description
            ]);
        }
       
    }

    static deleteById(id) {
        let existingProduct;

        this.findById(id).then(([product]) => {
            existingProduct = product[0];

            return db.execute("DELETE FROM products WHERE id = ?", [id]);
        })
        .then(([response]) => {
            if (response.affectedRows) {
                console.log("Product Deleted!");
                
                Cart.deleteProduct(existingProduct.id, existingProduct.price);
            }
        })
        .catch(err => console.log(err));
    }

    static fetchAll() {
        return db.execute("SELECT * FROM products");
    }

    static findById(id) {
        return db.execute("SELECT * FROM products WHERE id = ?", [id]);
    }
}

module.exports = Product