const mongoose = require("mongoose");

const dbConnect = async () => {
  try {
    await mongoose.connect(
"mongodb+srv://kaurpk328:pardeep1921224@cluster0.rd5tnpj.mongodb.net/"
    );

    console.log("db connected");
  } catch (e) {
    console.log(e);
  }
};

module.exports = dbConnect;