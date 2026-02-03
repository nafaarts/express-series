const express = require('express');
const bodyParser = require('body-parser');

const PORT = process.env.PORT || 3000;

const connectDB = require('./utils/database').connectDB;

// user model
const User = require('./models/user');

// routes
const shopRoutes = require('./routes/shop');
const adminRoutes = require('./routes/admin');

const app = express();

app.use(bodyParser.urlencoded({extended: true}));
app.use(express.static('public'));

app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

// middleware to add user to every request.
app.use(async (req,res,next) => {
  try {
      const user = await User.findByEmail('naufal@gmail.com')
      req.user = new User(user);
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

connectDB()
    .then(() => {
        return User.findByEmail('naufal@gmail.com')
    })
    .then(user => {
        if (!user) {
            console.log('We got no user, so we gonna create one!');
            const newUser = new User({ name: 'Naufal', email: 'naufal@gmail.com' });
            newUser.save();

            user = newUser;
        }

        console.log(user)

        app.listen(PORT, () => {
            console.log(`Server started on port [:${PORT}]`);
        });
    })
    .catch((err) => console.log(err));
