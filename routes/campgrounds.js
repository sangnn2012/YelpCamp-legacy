var express = require('express');
var router = express.Router();
var Campground = require('../models/campGround');
var middleware = require('../middleware');
var {
    validate,
    campgroundRules,
    campgroundUpdateRules,
    idParamRules
} = require('../middleware/validators');

// INDEX - show all campgrounds
router.get('/', async function(req, res) {
    try {
        var allCampgrounds = await Campground.find({});
        res.render('campgrounds/index', { campgrounds: allCampgrounds });
    } catch (err) {
        console.error(err);
        req.flash('error', 'Error loading campgrounds');
        res.redirect('/');
    }
});

// NEW - show form to create a new campground
router.get('/new', middleware.isLoggedIn, function(req, res) {
    res.render('campgrounds/new');
});

// CREATE - adds new campgrounds to database
router.post('/', middleware.isLoggedIn, campgroundRules, validate, async function(req, res) {
    try {
        var newCampground = {
            name: req.body.name,
            price: req.body.price,
            image: req.body.image,
            description: req.body.description,
            author: {
                id: req.user._id,
                username: req.user.username
            }
        };

        await Campground.create(newCampground);
        res.redirect('/campgrounds');
    } catch (err) {
        console.error(err);
        req.flash('error', 'Error creating campground');
        res.redirect('/campgrounds');
    }
});

// SHOW - shows more info about one campground
router.get('/:id', idParamRules, validate, async function(req, res) {
    try {
        var foundCampground = await Campground.findById(req.params.id).populate('comments');
        if (!foundCampground) {
            req.flash('error', 'Campground not found');
            return res.redirect('/campgrounds');
        }
        res.render('campgrounds/show', { campground: foundCampground });
    } catch (err) {
        console.error(err);
        req.flash('error', 'Error loading campground');
        res.redirect('/campgrounds');
    }
});

// EDIT campground route
router.get('/:id/edit', idParamRules, validate, middleware.checkCampgroundOwnership, async function(req, res) {
    try {
        var foundCampground = await Campground.findById(req.params.id);
        if (!foundCampground) {
            req.flash('error', 'Campground not found');
            return res.redirect('/campgrounds');
        }
        res.render('campgrounds/edit', { campground: foundCampground });
    } catch (err) {
        console.error(err);
        req.flash('error', 'Error loading campground');
        res.redirect('/campgrounds');
    }
});

// UPDATE campground route
router.put('/:id', idParamRules, campgroundUpdateRules, validate, middleware.checkCampgroundOwnership, async function(req, res) {
    try {
        // Sanitize update data - only allow specific fields
        var updateData = {
            name: req.body.campground.name,
            price: req.body.campground.price,
            image: req.body.campground.image,
            description: req.body.campground.description
        };

        await Campground.findByIdAndUpdate(req.params.id, updateData);
        res.redirect('/campgrounds/' + req.params.id);
    } catch (err) {
        console.error(err);
        req.flash('error', 'Error updating campground');
        res.redirect('/campgrounds');
    }
});

// DESTROY campground route
router.delete('/:id', idParamRules, validate, middleware.checkCampgroundOwnership, async function(req, res) {
    try {
        await Campground.findByIdAndDelete(req.params.id);
        req.flash('success', 'Campground deleted');
        res.redirect('/campgrounds');
    } catch (err) {
        console.error(err);
        req.flash('error', 'Error deleting campground');
        res.redirect('/campgrounds');
    }
});

module.exports = router;
