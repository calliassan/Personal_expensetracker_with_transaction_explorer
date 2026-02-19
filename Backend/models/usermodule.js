const mongoose = require("mongoose");
const userobjectmodel = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
    required: true,
    minlength: 2,
    maxlength: 100,
  },
  email: {
    type: String,
    trim: true,
    required: true,
    minlength: 2,
    maxlength: 100,
    match: [/^\S+@\S+\.\S+$/, "Invalid email format"],
    unique: true,
  },
  password: {
    type: String,
    trim: true,
    required: true,
    minlength: 2,
    maxlength: 100,
  },
});
const usermodel = mongoose.model("Bellcorp", userobjectmodel);
module.exports = usermodel;
