const mongodb = require('mongodb');

const getDB = require('../utils/database').getDB;

const COLLECTION_NAME = 'products';

class Product {
    constructor({ _id, name, price, description, imageUrl, userId }) {
        this._id = _id;
        this.name = name;
        this.price = price;
        this.description = description;
        this.imageUrl = imageUrl;
        this.userId = userId;
    }

    save() {
        if (this._id) {
            return getDB().collection(COLLECTION_NAME).updateOne({
                _id: new mongodb.ObjectId(this._id)
            }, {
                $set: {
                    name: this.name,
                    price: this.price,
                    description: this.description,
                    imageUrl: this.imageUrl,
                    userId: this.userId
                }
            });
        }

        return getDB().collection(COLLECTION_NAME).insertOne(this);
    }

    static fetchAll() {
        return getDB().collection(COLLECTION_NAME).find().toArray();
    }

    static findById(id) {
        return getDB().collection(COLLECTION_NAME).findOne({
            _id: new mongodb.ObjectId(id)
        });
    }

    static deleteById(id) {
        return getDB().collection(COLLECTION_NAME).deleteOne({
            _id: new mongodb.ObjectId(id)
        });
    }
}

module.exports = Product