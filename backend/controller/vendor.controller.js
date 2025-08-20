const prisma = require("../db/db.config");

const { validationResult } = require("express-validator");
const AppError = require("../utils/AppError");
const fs = require("fs");
const PDFDocument = require("pdfkit");

exports.addVendor = async (req, res) => {
  try {
    const error = validationResult(req);

    if (!error.isEmpty()) {
      const err = error.array()[0].msg;
      throw new AppError(err, 400);
    }

    const { vendor_name, vendor_contact_number, vendor_address } = req.body;

    const newVendor = await prisma.vendor.create({
      data: {
        vendor_name,
        vendor_contact_number,
        vendor_address,
      },
    });

    res.status(201).json({ newVendor });
  } catch (err) {
    console.log(err);
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }

    res.status(500).json({ error: "Something went wrong" });
  }
};

exports.updateVendor = async (req, res) => {
  const vendor_id = req.params.id;

  const { vendor_name, vendor_address, vendor_contact_number } = req.body;

  try {
    await prisma.vendor.update({
      where: {
        vendor_id: Number(vendor_id),
      },
      data: {
        vendor_name,
        vendor_address,
        vendor_contact_number,
      },
    });

    return res.status(200).json({ msg: "vendor updated" });
  } catch (err) {
    console.log(err);
    if (error.code === "P2025") {
      return res.status(404).json({ message: "Vendor not found" });
    }
    res.status(500).json({ error: "something went wrong" });
  }
};

exports.deleteVendor = async (req, res) => {
  const vendor_id = req.params.id;

  try {
    const billPdfs = await prisma.transaction.findMany({
      where: {
        vendor_id: Number(vendor_id),
      },
      select: {
        bill_file_url: true,
      },
    });

    await prisma.vendor.delete({
      where: {
        vendor_id: Number(vendor_id),
      },
    });

    billPdfs.forEach((bill) => {
      fs.unlink(bill.bill_file_url, (err) => {
        console.log("Error deleting", err);
      });
    });

    return res.status(200).json({ msg: "vendor deleted" });
  } catch (err) {
    console.log(err);
    if (err.code === "P2025") {
      return res.status(404).json({ message: "Vendor not found" });
    }
    res.status(500).json({ error: "something went wrong" });
  }
};

exports.fetchVendors = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;

    // Validation for page parameter
    if (page < 1) {
      throw new AppError("Page number must be greater than 0", 400);
    }

    const skip = (page - 1) * limit;

    // Get total count first to validate page range
    const totalVendors = await prisma.vendor.count();
    const totalPages = Math.ceil(totalVendors / limit);

    // Check if requested page exceeds available pages
    if (page > totalPages && totalVendors > 0) {
      throw new AppError("Page not found", 404);
    }

    const vendors = await prisma.vendor.findMany({
      skip: skip,
      take: limit,
      orderBy: {
        vendor_id: "desc", // or 'asc' based on your preference
      },
    });

    res.status(200).json({
      vendors,
    });
  } catch (err) {
    console.log(err);
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    res.status(500).json({ error: "Something went wrong" });
  }
};

exports.exportsVendorPDF = async (req, res) => {
  try {
    const vendor_id = parseInt(req.params.id);
    const vendor = await prisma.vendor.findUnique({
      where: { vendor_id },
    });

    if (!vendor) {
      throw new AppError("not found", 404);
    }

    const doc = new PDFDocument({ margin: 30 });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=vendor_${vendor_id}.pdf`
    );

    doc.pipe(res);

    doc.fontSize(18).text("Vendor Report", { align: "center" });
    doc.moveDown(2);

    doc.fontSize(14).text(`Vendor ID: ${vendor.vendor_id}`);
    doc.fontSize(12).text(`Name: ${vendor.vendor_name}`);
    doc.text(`Contact: ${vendor.vendor_contact_number}`);
    doc.text(`Address: ${vendor.vendor_address || "N/A"}`);
    doc.text(`Total Amount: ${vendor.total_amount || 0}`);
    doc.text(`Pending Amount: ${vendor.pending_amount || 0}`);
    doc.text(`Status: ${vendor.status}`);

    doc.end();
  } catch (error) {
    console.error(error);
    if (error instanceof AppError) {
      return res.status(error.statusCode).json({ error: error.message });
    }
    res.status(500).json({ error: "Failed to export vendor to PDF" });
  }
};
