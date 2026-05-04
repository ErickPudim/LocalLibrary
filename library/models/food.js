const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const FoodSchema = new Schema({
  name: { type: String, required: true, maxLength: 100 },
  composition: { type: String, required: true, maxLength: 100 },
  price: { type: Number, required: true, maxLength: 100 },
  quantity: { type: Number, required: true, maxLength: 100 },

});

// Virtual for food's URL
FoodSchema.virtual("url").get(function () {
  // We don't use an arrow function as we'll need the this object
  return `/catalog/food/${this._id}`;
});

// Export model
module.exports = mongoose.model("Food", FoodSchema);