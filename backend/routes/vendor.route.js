const express = require("express");
const vendorValidation = require("../validations/vendor.validation");
const {
  addVendor,
  updateVendor,
  deleteVendor,
  fetchVendors,
  exportsVendorPDF,
} = require("../controller/vendor.controller");

const vendorRouter = express.Router();

vendorRouter.post("/vendor/create", vendorValidation, addVendor);
vendorRouter.put("/vendor/edit/:id", updateVendor);
vendorRouter.delete("/vendor/delete/:id", deleteVendor);
vendorRouter.get("/vendor/list", fetchVendors);
vendorRouter.get("/vendor/export/pdf/:id", exportsVendorPDF);

module.exports = vendorRouter;
