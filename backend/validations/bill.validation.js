const { check, validationResult } = require("express-validator");

const fs = require("fs");

const billValidation = [
  check("bill_amount")
    .trim()
    .notEmpty()
    .withMessage("Bill amount is required")
    .isNumeric()
    .withMessage("Bill amount must be numeric")
    .isFloat({ min: 0.01 })
    .withMessage("Bill amount must be greater than 0"),

  check("transaction_date")
    .notEmpty()
    .withMessage("Transaction date is required")
    .isISO8601()
    .withMessage("Transaction date must be a valid date (YYYY-MM-DD)")
    .custom((value) => {
      const inputDate = new Date(value);
      const today = new Date();
      today.setHours(23, 59, 59, 999); // End of today

      if (inputDate > today) {
        throw new Error("Transaction date cannot be in the future");
      }
      return true;
    }),

  // Middleware to handle validation errors
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      if (req.file) {
        fs.unlink(req.file.path, (err) => {
          if (err) {
            console.error("Error deleting uploaded file:", err);
          }
        });
      }
      const errorMessage = errors.array()[0].msg;
      return res.status(400).json({ error: errorMessage });
    }
    next();
  },
];

module.exports = billValidation;
