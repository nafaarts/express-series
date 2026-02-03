const Product = require("../models/product");

exports.getProducts = (req, res) => {
    Product.fetchAll()
    .then(([products]) => {
        res.render('admin/products', {
            pageTitle: 'Admin Products',
            path: '/admin/products',
            products
        })
    })
    .catch(err => {
        res.status(500).send(err)
    });
}

exports.getAddProduct = (req, res) => {
    res.render('admin/edit-product', {
        pageTitle: 'Add Product',
        path: '/add-product',
        editMode: false
    });
}

exports.postAddProduct = (req, res) => {
    const { name, imageUrl, price, description } = req.body;

    const product = new Product(null, name, imageUrl, price, description);
    product.save();

    res.redirect('/');
}

exports.getEditProduct = (req, res) => {
    const editMode = req.query.edit;
    if (!editMode) {
        return res.redirect('/');
    }

    const productId = req.params.productId;
    Product.findById(productId)
    .then(([product]) => {
        if (!product) {
            return res.redirect('/');
        }

        res.render('admin/edit-product', {
            pageTitle: 'Edit Product',
            path: '/edit-product',
            editMode,
            product: product[0]
        });
    })
    .catch(err => {
        res.status(500).send(err)
    });
}

exports.postEditProduct = (req, res) => {
    const { id, name, imageUrl, price, description } = req.body;

    const updatedProduct = new Product(id, name, imageUrl, price, description);
    updatedProduct.save();

    res.redirect('/admin/products');
}

exports.postDeleteProduct = (req, res) => {
    const productId = req.body.productId;

    Product.deleteById(productId);

    res.redirect('/admin/products');
}