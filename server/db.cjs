// db.cjs
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "config.env") });

mongoose
  .connect(process.env.ATLAS_URL)
  .then(() => console.log("Database Connected"))
  .catch((err) => console.log(err));

module.exports = mongoose;
