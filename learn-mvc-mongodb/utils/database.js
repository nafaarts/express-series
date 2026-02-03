const MongoClient = require('mongodb').MongoClient;

const uri = "mongodb+srv://bgnops:QBGh0Y5BXcSTrXYI@belajar.zjkg6.mongodb.net/?retryWrites=true&w=majority&appName=Belajar";

let _db;

const connectDB = () => {
    console.log("Connecting to MongoDB....");
    return new Promise(async (resolve, reject) => {
        try {
            const client = await MongoClient.connect(uri);
            _db = client.db('shop');
            resolve(true);
        } catch (error) {
            reject(error);
        }
    })
}

const getDB = () => {
    if (_db) {
        return _db;
    }

    return "No Database Found!";
}

module.exports = {
    connectDB,
    getDB
}