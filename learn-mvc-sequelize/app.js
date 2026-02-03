const express = require('express');
const bodyParser = require('body-parser');

// routes
const shopRoutes = require('./routes/shop');
const adminRoutes = require('./routes/admin');

// database
const sequelize = require('./utils/database');

// models
const User = require('./models/user');
const Product = require('./models/product');
const Cart = require('./models/cart');
const CartItem = require('./models/cart-item');
const Order = require('./models/order');
const OrderItem = require('./models/order-item');

const app = express();

app.use(bodyParser.urlencoded({extended: true}));
app.use(express.static('public'));

app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

// middleware to add user to every request.
app.use(async (req,res,next) => {
  try {
      req.user = await User.findByPk(1);
      next();
  } catch (err) {
      console.log(err);
  }
})

app.use(shopRoutes);
app.use('/admin', adminRoutes);

app.use('/', (req, res) => {
    res.render('404', {
        pageTitle: 'Not Found',
        path: ''
    });
})

// relations
Product.belongsTo(User, { constraints: true, onDelete: 'CASCADE' });
User.hasMany(Product);
User.hasOne(Cart);
Cart.belongsTo(User);
Cart.belongsToMany(Product, { through: CartItem });
Product.belongsToMany(Cart, { through: CartItem });
Order.belongsTo(User);
User.hasMany(Order);
Order.belongsToMany(Product, { through: OrderItem });

// sequelize
//     // .sync({force: true})
//     .sync()
//     .then(() => {
//         return User.findByPk(1);
//     })
//     .then(user => {
//         if (!user) {
//             return User.create({
//                 name: 'Naufal',
//                 email: 'naufal@gmail.com',
//             });
//         }
//
//         return user;
//     })
//     .then(async user => {
//         const userCart = await user.getCart();
//         if (!userCart) {
//             await user.createCart();
//         }
//
//         app.listen(3000, () => {
//             console.log('App listening on port 3000');
//         });
//     })
//     .catch(err => console.log(err));

const initialDB = () => {
    return new Promise(async (resolve, reject) => {
        try {
            await sequelize.sync();
            // await sequelize.sync({ force: true });

            let user = await User.findByPk(1);
            if (!user) {
                user = await User.create({ name: 'Naufal', email: 'naufal@gmail.com' });
            }

            const userCart = await user.getCart();
            if (!userCart) {
                await user.createCart();
            }

            resolve(user)
        } catch (err) {
            reject(err);
        }
    })
}

Promise.all([initialDB()])
    .then(user => {
    // console.log(user);
    app.listen(3000);
}).catch(err => console.log(err));