var express = require('express');
var router = express.Router({ mergeParams: true });
var Campground = require('../models/campGround');
var Comment = require('../models/comment');
var middleware = require('../middleware');
var {
    validate,
    commentRules,
    idParamRules,
    commentIdParamRules
} = require('../middleware/validators');

// ========================
// COMMENTS ROUTES
// ========================

// NEW - show form to create new comment
router.get('/new', middleware.isLoggedIn, idParamRules, validate, async function(req, res) {
    try {
        var campground = await Campground.findById(req.params.id);
        if (!campground) {
            req.flash('error', 'Campground not found');
            return res.redirect('/campgrounds');
        }
        res.render('comments/new', { campground: campground });
    } catch (err) {
        console.error(err);
        req.flash('error', 'Error loading campground');
        res.redirect('/campgrounds');
    }
});

// CREATE - add new comment
router.post('/', middleware.isLoggedIn, idParamRules, commentRules, validate, async function(req, res) {
    try {
        var campground = await Campground.findById(req.params.id);
        if (!campground) {
            req.flash('error', 'Campground not found');
            return res.redirect('/campgrounds');
        }

        var comment = await Comment.create(req.body.comment);
        comment.author.id = req.user._id;
        comment.author.username = req.user.username;
        await comment.save();

        campground.comments.push(comment);
        await campground.save();

        req.flash('success', 'Successfully added comment');
        res.redirect('/campgrounds/' + campground._id);
    } catch (err) {
        console.error(err);
        req.flash('error', 'Error creating comment');
        res.redirect('/campgrounds');
    }
});

// EDIT - show edit form for comment
router.get('/:comment_id/edit', idParamRules, commentIdParamRules, validate, middleware.checkCommentOwnership, async function(req, res) {
    try {
        var foundComment = await Comment.findById(req.params.comment_id);
        if (!foundComment) {
            req.flash('error', 'Comment not found');
            return res.redirect('back');
        }
        res.render('comments/edit', { campground_id: req.params.id, comment: foundComment });
    } catch (err) {
        console.error(err);
        req.flash('error', 'Error loading comment');
        res.redirect('back');
    }
});

// UPDATE - update comment
router.put('/:comment_id/', idParamRules, commentIdParamRules, commentRules, validate, middleware.checkCommentOwnership, async function(req, res) {
    try {
        await Comment.findByIdAndUpdate(req.params.comment_id, req.body.comment);
        res.redirect('/campgrounds/' + req.params.id);
    } catch (err) {
        console.error(err);
        req.flash('error', 'Error updating comment');
        res.redirect('back');
    }
});

// DESTROY - delete comment
router.delete('/:comment_id', idParamRules, commentIdParamRules, validate, middleware.checkCommentOwnership, async function(req, res) {
    try {
        await Comment.findByIdAndDelete(req.params.comment_id);
        req.flash('success', 'Comment deleted');
        res.redirect('/campgrounds/' + req.params.id);
    } catch (err) {
        console.error(err);
        req.flash('error', 'Error deleting comment');
        res.redirect('back');
    }
});

module.exports = router;
