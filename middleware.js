const Listing = require("./Models/listing");
const Review = require("./Models/review");
const ExpressError = require('./utils/ExpressError.js');
const { listingSchema, reviewSchema } = require('./schema.js');


//middleware to authenticate if the user is logged in or not to add listing...
module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "You must be logged in first!");
    return res.redirect("/login");
  }
  next();
};

//middleware that save redirect URL in res.locals 
module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
}

//For authorization fot listing updation
module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;
  if (!req.user) {
    req.flash("error", "You must be logged in first!");
    return res.redirect("/login");
  }
  let listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Dish does not exist.");
    return res.redirect("/listings");
  }
  if (!listing.owner || !listing.owner.equals(req.user._id)) {
    req.flash("error", "You must be the owner to perform operations.");
    return res.redirect(`/listings/${id}`);
  }
  next();
}

//for listing validations
module.exports.validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

//For review validations
module.exports.validateReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

//middleware to check that the author of that review is deleted that review or else
module.exports.isReviewAuthor = async (req, res, next) => {
  let { id, reviewId } = req.params;
  let review = await Review.findById(reviewId);
  if (!review || !review.author || !review.author.equals(req.user._id)) {
    req.flash("error", "You must be the author of this review to perform operations on it.");
    return res.redirect(`/listings/${id}`);
  }
  next();
};