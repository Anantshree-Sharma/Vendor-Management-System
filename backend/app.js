require("dotenv").config();

const express = require("express");
const path = require("path");
const cors = require("cors");

const vendorRouter = require("./routes/vendor.route");
const rootDir = require("./utils/rootDir.util");
const billRouter = require("./routes/bill.route");

const app = express();

app.use(cors());

app.use("/uploads", express.static(path.join(rootDir, "uploads")));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", vendorRouter);
app.use("/api", billRouter);

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Running on : http://localhost:${PORT}`);
});
