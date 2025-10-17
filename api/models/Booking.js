const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  place: { type: mongoose.Schema.Types.ObjectId, require: true, ref: "place" },
  user: { type: mongoose.Schema.Types.ObjectId, require: true },
  checkIn: { type: Date, require: true },
  checkOut: { type: Date, require: true },
  username: { type: String, require: true },
  mobile: { type: String, require: true },
  price: { type: Number, require: true },
  numberOfGuests: { type: Number, require: true },
});

const BookingModel = mongoose.model("Booking", bookingSchema);

module.exports = BookingModel;
