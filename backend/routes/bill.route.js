const express = require("express");

const { billUpload, fetchAllBills } = require("../controller/bill.controller");
const uploadBill = require("../middleware/multer");
const billValidation = require("../validations/bill.validation");

const billRouter = express.Router();

billRouter.post("/transaction/:id", uploadBill, billValidation, billUpload);

billRouter.get("/transaction/list/:id", fetchAllBills);

module.exports = billRouter;
