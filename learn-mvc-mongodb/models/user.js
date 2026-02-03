const mongodb = require('mongodb');

const getDB = require('../utils/database').getDB;

const COLLECTION_NAME = 'users';

class User {
    constructor({ _id, name, email, cart }) {
        this._id = _id;
        this.name = name;
        this.email = email;
        this.cart = cart ?? { items: [] };
    }

    save() {
        if (this._id) {
            return getDB().collection(COLLECTION_NAME).updateOne({
                _id: new mongodb.ObjectId(this._id),
            }, {
                $set: {
                    name: this.name,
                    email: this.email,
                }
            });
        }

        return getDB().collection(COLLECTION_NAME).insertOne(this)
    }

    addToCart(product) {
        let updatedCartItem = [...this.cart.items];

        const existingProductIndex = this.cart.items.findIndex(cp => cp.productId.toString() === product._id.toString());
        if (existingProductIndex >= 0) {
            updatedCartItem[existingProductIndex].quantity += 1;
        } else {
            updatedCartItem.push({
                productId: product._id,
                quantity: 1,
            });
        }

        return getDB().collection(COLLECTION_NAME).updateOne({
            _id: new mongodb.ObjectId(this._id),
        }, {
            $set: { cart: { items: updatedCartItem } },
        });
    }

    getCart() {
        const cartProductIds = this.cart.items.map(cp => cp.productId);

        return getDB().collection('products').find({ _id: { $in: cartProductIds } }).toArray()
            .then(products => {
                return products.map(product => {
                        return {
                            ...product,
                            quantity: this.cart.items.find(c => c.productId.toString() === product._id.toString()).quantity,
                        }
                });
            });
    }

    deleteProductFromCart(productId) {
        const updatedCartItem = this.cart.items.filter(cp => cp.productId.toString() !== productId);

        return getDB().collection(COLLECTION_NAME).updateOne({
            _id: new mongodb.ObjectId(this._id),
        }, {
            $set: { cart: { items: updatedCartItem } },
        });
    }

    createOrder() {
        return this.getCart().then(cart => {
            return getDB().collection('orders').insertOne({
                items: cart,
                user: {
                    _id: this._id,
                    name: this.name
                }
            });
        }).then(() => {
            this.cart = { items: [] };
            return getDB().collection(COLLECTION_NAME).updateOne({
                _id: new mongodb.ObjectId(this._id)
            }, { $set: { cart: { items: [] } } });
        });
    }

    getOrders() {
        return getDB().collection('orders').find({
            'user._id': new mongodb.ObjectId(this._id)
        }).toArray();
    }

    static findById(id) {
        return getDB().collection(COLLECTION_NAME).findOne({
            _id: new mongodb.ObjectId(id),
        })
    }

    static findByEmail(email) {
        return getDB().collection(COLLECTION_NAME).findOne({
            email: email
        });
    }
}

module.exports = User;