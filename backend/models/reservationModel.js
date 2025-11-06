import mongoose from "mongoose";

const dishSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const reservationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    type: { type: String, enum: ["table", "suite", "event"], required: true },
    
    // Table reservation fields
    guests: { type: Number, min: 1 },
    date: { type: String },
    time: { type: String },
    location: { type: String },
    area: { type: String },
    table: { type: String },
    dishes: { type: [dishSchema], default: [] },
    
    // Suite reservation fields
    suite: { type: String },
    suiteName: { type: String },
    suitePrice: { type: Number },
    checkIn: { type: String },
    checkOut: { type: String },
    
    // Event reservation fields
    venue: { type: String },
    venueName: { type: String },
    eventPrice: { type: Number },
    eventDate: { type: String },
    eventType: { type: String },
    
    notes: { type: String },
    total: { type: Number, default: 0 },
    status: { type: String, enum: ["pending", "confirmed", "completed", "cancelled"], default: "pending" },
  },
  { timestamps: true }
);

const Reservation = mongoose.model("Reservation", reservationSchema);
export default Reservation;
