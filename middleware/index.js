var Campground = require("../models/campGround");
var Comment = require("../models/comment");

// all the middleware goes here
var middlewareObj = {};

middlewareObj.checkCampgroundOwnership = async function(req, res, next) {
    if (req.isAuthenticated()) {
        try {
            var foundCampground = await Campground.findById(req.params.id);
            if (!foundCampground) {
                req.flash("error", "Campground not found");
                return res.redirect("back");
            }
            // does user own the campground?
            if (foundCampground.author.id.equals(req.user._id)) {
                next();
            } else {
                req.flash("error", "You don't have permission to do that");
                res.redirect("back");
            }
        } catch (err) {
            console.error(err);
            req.flash("error", "Something went wrong");
            res.redirect("back");
        }
    } else {
        req.flash("error", "You need to be logged in to do that");
        res.redirect("back");
    }
};

middlewareObj.checkCommentOwnership = async function(req, res, next) {
    if (req.isAuthenticated()) {
        try {
            var foundComment = await Comment.findById(req.params.comment_id);
            if (!foundComment) {
                req.flash("error", "Comment not found");
                return res.redirect("back");
            }
            // does user own the comment?
            if (foundComment.author.id.equals(req.user._id)) {
                next();
            } else {
                req.flash("error", "You do not have permission to do that");
                res.redirect("back");
            }
        } catch (err) {
            console.error(err);
            req.flash("error", "Something went wrong");
            res.redirect("back");
        }
    } else {
        req.flash("error", "You need to be logged in to do that");
        res.redirect("back");
    }
};

middlewareObj.isLoggedIn = function(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }
    req.flash("error", "You need to be logged in to do that");
    res.redirect("/login");
};

module.exports = middlewareObj;
