const Product = require("../models/product");

exports.getProducts = (req, res) => {
    Product.fetchAll()
    .then(products => {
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

    const product = new Product({
        _id: null,
        name,
        imageUrl,
        price,
        description,
        userId: req.user._id
    });

    product.save()
        .then((product) => {
            console.log(product);

            res.redirect('/admin/products');
        })
        .catch((err) => {
            res.status(500).send(err)
        })
}

exports.getEditProduct = (req, res) => {
    const editMode = req.query.edit;
    if (!editMode) {
        return res.redirect('/');
    }

    const productId = req.params.productId;
    Product.findById(productId)
        .then(product => {
            if (!product) {
                return res.redirect('/');
            }

            res.render('admin/edit-product', {
                pageTitle: 'Edit Product',
                path: '/edit-product',
                editMode,
                product: product
            });
        })
        .catch(err => {
            res.status(500).send(err)
        });
}

exports.postEditProduct = (req, res) => {
    const { _id, name, imageUrl, price, description } = req.body;

    const product = new Product({
        _id,
        name,
        price,
        imageUrl,
        description,
        userId: req.user._id
    });

    product.save()
        .then(() => {
            console.log("Product updated!");

            res.redirect('/admin/products');
        })
        .catch(err => {
            res.status(500).send(err)
        });
}

exports.postDeleteProduct = (req, res) => {
    const productId = req.body.productId;

    Product.deleteById(productId)
    .then(() => {
        console.log("Product deleted!");

        res.redirect('/admin/products');
    })
    .catch(err => {
        res.status(500).send(err)
    });
}