const mongoose = require("mongoose");

const text = {
  type: String,
  cast: false, // только строки, числа не превращаются в строки
  required: true,
  trim: true,
  minlength: 2,
  maxlength: 20,
};

const bookSchema = new mongoose.Schema(
  {
    title: text,
    author: text,
    year: { type: Number, cast: false, required: true },
  },
  { versionKey: false },
);

module.exports = mongoose.model("Book", bookSchema);
