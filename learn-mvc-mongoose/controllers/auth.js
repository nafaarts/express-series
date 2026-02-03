const bcrypt = require('bcryptjs');

const User = require('../models/user');

exports.getLogin = (req, res) => {
    res.render('auth/login', {
        pageTitle: 'Login',
        path: '/login',
    });
}

exports.postLogin = async (req, res) => {
     try {
         const { email, password } = req.body;

         // check user is existing
         const user = await User.findOne({ email })
             .select('+authentication.password');
         if (!user) {
             console.log('User not found');
             return res.redirect('/login');
         }

         // compare password
         const isCorrect = await bcrypt.compare(password, user.authentication.password);
         if (!isCorrect) {
             console.log('Wrong email or password');
             return res.redirect('/login');
         }

         // set sessions
         req.session.userId = user._id;
         req.session.isAuthenticated = true;
         await req.session.save();

         console.log('Login successful');
         res.redirect('/');
     } catch (err) {
         console.log(err);
         res.status(400).send(err.message);
     }
}

exports.getRegister = (req, res) => {
    res.render('auth/register', {
        pageTitle: 'Register',
        path: '/register',
    });
}

exports.postRegister = async (req, res) => {
    try {
        const { name, email, password, passwordConfirmation } = req.body;

        if (!name || !email || !password || !passwordConfirmation) {
            console.log('do not leave input blank');
            return res.redirect('/register');
        }

        if (password !== passwordConfirmation) {
            console.log('Password did not match');
            return res.redirect('/register');
        }

        // generate password
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);

        const user = new User({
            name,
            email,
            authentication: { password: hash, salt },
            cart: { items: [] }
        });
        await user.save();

        res.redirect('/login');
    } catch (err) {
        console.log(err);
        res.status(400).send(err);
    }
}

exports.postLogout = async (req, res) => {
    try {
        await req.session.destroy();

        res.redirect('/login');
    } catch (err) {
        console.log(err);
        res.status(400).send(err.message);
    }
}