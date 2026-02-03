const express = require('express');
const session = require('express-session');
const MongoDBStore = require('connect-mongodb-session')(session);
const { doubleCsrf } = require('csrf-csrf');
const cookieParser = require('cookie-parser');
const bodyParser = require("body-parser");

const PORT = process.env.PORT || 3000;

// mongodb driver (mongoose)
const mongoose = require('mongoose');
const DB_URI = "mongodb+srv://bgnops:QBGh0Y5BXcSTrXYI@belajar.zjkg6.mongodb.net";
const DB_NAME = "shop";

// user model
const User = require('./models/user');

// routes
const shopRoutes = require('./routes/shop');
const adminRoutes = require('./routes/admin');
const authRoutes = require('./routes/auth');

const app = express();
const store = new MongoDBStore({
    uri: DB_URI,
    databaseName: DB_NAME,
    collection: 'sessions',
}, err => {
    if (err) {
        console.log('MongoDB connection error: ', err);
    }
});

// Catch MongoDBStore errors
store.on('error', (error) => console.log(error));

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static('public'));

app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

// session
app.use(session({
    secret: 'my secret',
    resave: false,
    saveUninitialized: false,
    store
}));

// csrf
// These settings are only for local development testing.
// Do not use these in production.
// In production, ensure you're using cors and helmet and have proper configuration.
const { doubleCsrfProtection } = doubleCsrf({
    getSecret: () => "this is a test", // NEVER DO THIS
    cookieName: "x-csrf-test", // Prefer "__Host-" prefixed names if possible
    cookieOptions: { sameSite: false, secure: false }, // not ideal for production, development only
    getTokenFromRequest: (req) => {
        // If the incoming request is a multipart content type
        // then get the token from the body.
        if (req.is("multipart")) {
            return req.body["CSRFToken"];
        }
        // Otherwise use the header for all other request types
        return req.headers["x-csrf-token"];
    },
});
app.use(cookieParser("some super secret thing, please do not copy this"));
app.use(doubleCsrfProtection);


// middleware to add user to every request.
app.use(async (req,res,next) => {
    res.locals.isAuthenticated = req.session.isAuthenticated;
    res.locals.csrfToken = req.csrfToken();

    if (req.session.isAuthenticated) {
        const user = await User.findOne(req.session.userId);
        req.session.user = user;
        res.locals.username = user.name;
    }

    next();
})

app.use('/admin', adminRoutes);
app.use(shopRoutes);
app.use(authRoutes);

app.use((req, res) => {
    res.render('404', {
        pageTitle: 'Not Found',
        path: ''
    });
})

const main = async () => {
    await mongoose.connect(`${DB_URI}/${DB_NAME}`);
    console.log('database connected..');

    app.listen(PORT, () => {
        console.log(`Nodejs server listening on ${PORT}`);
    });
}

main().catch((err) => {
    console.log('Error: ', err);
})