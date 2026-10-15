const mongoose = require("mongoose");

const { Schema } = mongoose;

const { seviceSchema } = require("./Service");

const partySchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    budget: {
      type: Number,
      required: true,
    },
    Image: {
      type: String,
      required: true,
    },
    services: {
      type: [seviceSchema],
    },
  },
  { timestamps: true },
);

const Party = mongoose.model("Party", partySchema);

module.exports = Party;
