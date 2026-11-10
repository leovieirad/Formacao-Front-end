const { text } = require("express");
const mongoose = require("mongoose");
const schema = mongoose.Schema;

const commentSchema = new schema({
  name: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
});

const MemorySchema = new schema(
  {
    title: {
      type: String,
      required: true,
    },
    src: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    favorite: {
      type: Boolean,
    },
    comments: [commentSchema],
  },
  { timestamps: true },
);

module.exports = mongoose.model("Memory", MemorySchema);