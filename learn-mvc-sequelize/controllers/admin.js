const Product = require("../models/product");

exports.getProducts = (req, res) => {
    // Product.findAll()
    req.user.getProducts()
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

    // Product.create({ name, imageUrl, price, description })
    req.user
        .createProduct({ name, imageUrl, price, description })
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
    // Product.findByPk(productId)
    req.user.getProducts({
        where: {
            id: productId
        }
    })
        .then(products => {
            const product = products[0];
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
    const { id, name, imageUrl, price, description } = req.body;

    Product.findByPk(id)
        .then(product => {
            product.name = name;
            product.imageUrl = imageUrl;
            product.price = price;
            product.description = description;

            return product.save();
        })
        .then(result => {
            console.log("Product updated!");

            res.redirect('/admin/products');
        })
        .catch(err => {
            res.status(500).send(err)
        });
}

exports.postDeleteProduct = (req, res) => {
    const productId = req.body.productId;

    Product.destroy({
        where: { id: productId }
    })
    .then(() => {
        console.log("Product deleted!");

        res.redirect('/admin/products');
    })
    .catch(err => {
        res.status(500).send(err)
    });
}