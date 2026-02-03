const { Schema, model} = require('mongoose');


const userSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    authentication: {
        password: {
            type: String,
            required: true,
            select: false,
        },
        salt: {
            type: String,
            required: true,
            select: false,
        }
    },
    cart: {
        items: [{
            productId: {
                type: Schema.Types.ObjectId,
                ref: 'Product',
                required: true,
            },
            quantity: {
                type: Number,
                required: true,
            }
        }]
    }
});

userSchema.methods.addToCart = function (product) {
    const updatedCartItems = [...this.cart.items];
    const cartProductIndex = this.cart.items.findIndex(item => item.productId.toString() === product._id.toString());

    if (cartProductIndex > -1) {
        updatedCartItems[cartProductIndex].quantity += 1;
    } else {
        updatedCartItems.push({
            productId: product._id,
            quantity: 1,
        });
    }

    this.cart.items = updatedCartItems;

    return this.save();
}

userSchema.methods.removeFromCart = function (productId) {
    this.cart.items = this.cart.items.filter(item => item.productId.toString() !== productId.toString());
    return this.save()
}

userSchema.methods.clearCart = function () {
    this.cart.items = [];
    return this.save();
}

module.exports = model('User', userSchema);