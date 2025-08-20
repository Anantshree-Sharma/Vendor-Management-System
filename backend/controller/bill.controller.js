const prisma = require("../db/db.config");
const AppError = require("../utils/AppError");
const fs = require("fs");
const { Status } = require("@prisma/client");

exports.billUpload = async (req, res) => {
  try {
    const { bill_amount, transaction_date } = req.body;
    const vendor_id = parseInt(req.params.id);
    const bill_file_url = req.file.path.replace(/\\/g, "/");

    const vendor = await prisma.vendor.findUnique({ where: { vendor_id } });

    if (!vendor) {
      throw new AppError("Vendor not found", 404);
    }

    const newBill = await prisma.transaction.create({
      data: {
        vendor_id,
        bill_amount: parseInt(bill_amount),
        transaction_date: new Date(transaction_date),
        bill_file_url,
      },
    });

    await prisma.vendor.update({
      where: {
        vendor_id,
      },
      data: {
        total_amount: {
          increment: newBill.bill_amount,
        },
        pending_amount: {
          increment: newBill.bill_amount,
        },
        status: Status.Pending,
      },
    });

    return res.status(201).json({ newBill });
  } catch (error) {
    console.log(error);
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) {
          console.error("Error deleting uploaded file:", err);
        }
      });
    }
    if (error instanceof AppError) {
      return res.status(error.statusCode).json({ error: error.message });
    }
    res.status(500).json({ error: "Something went wrong" });
  }
};

exports.fetchAllBills = async (req, res) => {
  try {
    const vendor_id = parseInt(req.params.id);

    const allBills = await prisma.transaction.findMany({
      where: {
        vendor_id,
      },
    });

    if (!allBills) {
      throw new AppError("Not found", 404);
    }

    return res.status(200).json({ allBills });
  } catch (error) {
    if (error instanceof AppError) {
      return res.status(error.statusCode).json({ error: error.message });
    }

    res.status(500).json({ error: "something went wrong" });
  }
};
