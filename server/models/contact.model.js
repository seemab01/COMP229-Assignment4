import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema({
  firstname: { type: String, required: "First name is required", trim: true },
  lastname: { type: String, required: "Last name is required", trim: true },
  email: {
    type: String,
    required: "Email is required",
    trim: true,
    match: [/.+\@.+\..+/, "Please fill a valid email address"],
  },
  contactNumber: { type: String, required: "Contact number is required", trim: true },
  message: { type: String, trim: true },
  created: { type: Date, default: Date.now },
});

export default mongoose.model("Contact", ContactSchema);
