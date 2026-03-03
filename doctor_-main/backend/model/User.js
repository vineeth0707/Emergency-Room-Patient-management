import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  gender: {
    type: String,
    enum: ["male", "female"],
    required: true
  },
  password: {
    type: String,
    required: true
  },
  age: {
    type: Number, 
    required: true
  },
  phonenumber: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ["patient", "doctor"],
    required: true
  },
  specialization: {
    type: String,
    enum: [
      "Cardiologist",
      "Dermatologist",
      "Endocrinologist",
      "Gastroenterologist",
      "General Physician",
      "Gynecologist",
      "Neurologist",
      "Oncologist",
      "Orthopedic Surgeon",
      "Pediatrician",
      "Psychiatrist",
      "Pulmonologist",
      "Urologist",
      "Ophthalmologist",
      "ENT Specialist",
      "Dentist"
    ],
    required: function() { return this.role === "doctor"; },
  },
});

const User = mongoose.model("User", UserSchema);

export default User;
