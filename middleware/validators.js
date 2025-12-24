var { body, param, validationResult } = require("express-validator");

// Helper to check validation results
var validate = function(req, res, next) {
    var errors = validationResult(req);
    if (!errors.isEmpty()) {
        req.flash("error", errors.array()[0].msg);
        return res.redirect("back");
    }
    next();
};

// Campground validation rules (for create - flat body)
var campgroundRules = [
    body("name")
        .trim()
        .notEmpty().withMessage("Campground name is required")
        .isLength({ max: 100 }).withMessage("Name must be less than 100 characters")
        .escape(),
    body("price")
        .trim()
        .notEmpty().withMessage("Price is required"),
    body("image")
        .trim()
        .notEmpty().withMessage("Image URL is required")
        .isURL().withMessage("Must be a valid URL"),
    body("description")
        .trim()
        .notEmpty().withMessage("Description is required")
        .isLength({ max: 5000 }).withMessage("Description must be less than 5000 characters")
];

// Campground update rules (for update - nested campground object from form)
var campgroundUpdateRules = [
    body("campground.name")
        .trim()
        .notEmpty().withMessage("Campground name is required")
        .isLength({ max: 100 }).withMessage("Name must be less than 100 characters")
        .escape(),
    body("campground.price")
        .trim()
        .notEmpty().withMessage("Price is required"),
    body("campground.image")
        .trim()
        .notEmpty().withMessage("Image URL is required")
        .isURL().withMessage("Must be a valid URL"),
    body("campground.description")
        .trim()
        .notEmpty().withMessage("Description is required")
        .isLength({ max: 5000 }).withMessage("Description must be less than 5000 characters")
];

// Comment validation rules
var commentRules = [
    body("comment.text")
        .trim()
        .notEmpty().withMessage("Comment text is required")
        .isLength({ max: 500 }).withMessage("Comment must be less than 500 characters")
];

// User registration validation
var registerRules = [
    body("username")
        .trim()
        .notEmpty().withMessage("Username is required")
        .isLength({ min: 3, max: 30 }).withMessage("Username must be 3-30 characters")
        .isAlphanumeric().withMessage("Username must contain only letters and numbers"),
    body("password")
        .notEmpty().withMessage("Password is required")
        .isLength({ min: 6 }).withMessage("Password must be at least 6 characters")
];

// MongoDB ObjectId validation
var idParamRules = [
    param("id")
        .isMongoId().withMessage("Invalid campground ID")
];

var commentIdParamRules = [
    param("comment_id")
        .isMongoId().withMessage("Invalid comment ID")
];

module.exports = {
    validate: validate,
    campgroundRules: campgroundRules,
    campgroundUpdateRules: campgroundUpdateRules,
    commentRules: commentRules,
    registerRules: registerRules,
    idParamRules: idParamRules,
    commentIdParamRules: commentIdParamRules
};
