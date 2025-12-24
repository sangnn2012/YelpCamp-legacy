var express = require('express');
var router = express.Router();
var passport = require('passport');
var User = require('../models/user');
var { validate, registerRules } = require('../middleware/validators');

// Root route
router.get('/', function(req, res) {
    res.render('landing');
});

// ===============
// Auth routes
// ===============

// Show register form
router.get('/register', function(req, res) {
    res.render('register');
});

// Handle register form
router.post('/register', registerRules, validate, async function(req, res) {
    try {
        var newUser = new User({ username: req.body.username });
        await User.register(newUser, req.body.password);

        passport.authenticate('local')(req, res, function() {
            req.flash('success', 'Welcome to YelpCamp ' + req.body.username);
            res.redirect('/campgrounds');
        });
    } catch (err) {
        req.flash('error', err.message);
        res.redirect('/register');
    }
});

// Show login form
router.get('/login', function(req, res) {
    res.render('login');
});

// Handle login form
router.post('/login', passport.authenticate('local', {
    successRedirect: '/campgrounds',
    failureRedirect: '/login',
    failureFlash: true
}), function(req, res) {});

// Logout route
router.get('/logout', function(req, res) {
    req.logout(function(err) {
        if (err) {
            console.error(err);
        }
        req.flash('success', 'Logged you out!');
        res.redirect('/campgrounds');
    });
});

module.exports = router;
