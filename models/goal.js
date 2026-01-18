const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  progress: {
    type: Number,
    min: 0,
    max: 100,
    required: true,
  },
});
module.exports = mongoose.model("Goal", goalSchema);
