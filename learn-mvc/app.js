const express = require('express');
const bodyParser = require('body-parser');

// routes
const shopRoutes = require('./routes/shop');
const adminRoutes = require('./routes/admin');

const app = express();

app.use(bodyParser.urlencoded({extended: true}));
app.use(express.static('public'));

app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

app.use(shopRoutes);
app.use('/admin', adminRoutes);

app.use('/', (req, res) => {
    res.render('404', {
        pageTitle: 'Not Found',
        path: ''
    });
})

app.listen(3000);