const { check } = require("express-validator");

const vendorValidation = [
  check("vendor_name")
    .trim()
    .isLength({ min: 3, max: 50 })
    .withMessage("Name should be 3-50 characters long"),

  check("vendor_address")
    .notEmpty()
    .withMessage("Address is required")
    .isLength({ min: 5, max: 100 })
    .withMessage("Address must be 5-100 characters long"),

  check("vendor_contact_number")
    .trim()
    .isNumeric()
    .withMessage("Contact number must be numeric")
    .isLength({ min: 10, max: 10 })
    .withMessage("Contact number must be exactly 10 digits"),
];

module.exports = vendorValidation;
