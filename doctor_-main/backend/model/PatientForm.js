import mongoose, { mongo } from "mongoose";

const PatientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  severity: {
    type: Number,
    required: true
  },
  adharNumber: {
    type: String,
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
    required: true
  }
});

const PatientForm= mongoose.model("PatientForm",PatientSchema);

export default PatientForm;