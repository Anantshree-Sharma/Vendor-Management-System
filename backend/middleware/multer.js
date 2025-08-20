const multer = require("multer");
const path = require("path");
const AppError = require("../utils/AppError");
const uniquePrefix = require("../utils/uniquePrefix");

// Configure storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Save files in /uploads folder
  },
  filename: (req, file, cb) => {
    cb(null, uniquePrefix(10) + file.originalname.replace(/\s+/g, "_"));
  },
});

// File filter for images OR PDFs
const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const allowedImageTypes = [".jpg", ".jpeg", ".png"];
  const allowedImageMimeTypes = ["image/jpeg", "image/jpg", "image/png"];

  const isImage =
    allowedImageTypes.includes(ext) &&
    allowedImageMimeTypes.includes(file.mimetype);
  const isPdf = ext === ".pdf" && file.mimetype === "application/pdf";

  if (isImage || isPdf) {
    cb(null, true); // Accept the file
  } else {
    cb(
      new AppError(
        "Only image files (.jpg, .jpeg, .png) or PDF files are allowed!",
        405
      ),
      false
    );
  }
};

// Final multer options
const multerOptions = {
  storage,
  fileFilter,
};

module.exports = multer(multerOptions).single("file");
