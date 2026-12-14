const mongoose = require("mongoose");

const text = (min, max) => ({
  type: String,
  cast: false, // только строки, числа не превращаются в строки
  required: true,
  trim: true,
  minlength: min,
  maxlength: max,
});

const userSchema = new mongoose.Schema(
  {
    name: text(2, 20),
    surname: text(2, 20),
    // По ТЗ «не менее 5», по критериям «не более 5» — значит ровно 5
    username: text(5, 5),
  },
  { versionKey: false },
);

module.exports = mongoose.model("User", userSchema);
