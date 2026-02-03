const Sequelize = require("sequelize");

const sequelize = new Sequelize(
    'nodejs-mysql', 'nodejswsl', 'qwerty!@#',
    {
        dialect : 'mysql',
        host    : '172.25.144.1',
        port    : 3306,
        logging : false,
    }
);

module.exports = sequelize;