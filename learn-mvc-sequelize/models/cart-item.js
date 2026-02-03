const Sequelize = require('sequelize');

const sequalize = require('../utils/database');

const CartItem = sequalize.define('cartItem', {
    id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    quantity: Sequelize.INTEGER,
});

module.exports = CartItem;