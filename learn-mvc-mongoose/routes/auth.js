const Router = require('express').Router();

const { getLogin, postLogin, getRegister, postRegister, postLogout } = require('../controllers/auth');
const { isGuest } = require("../middleware/auth");

Router.get('/login', isGuest, getLogin);

Router.post('/login', isGuest, postLogin);

Router.get('/register', isGuest, getRegister);

Router.post('/register', isGuest, postRegister);

Router.post('/logout', postLogout);

module.exports = Router;