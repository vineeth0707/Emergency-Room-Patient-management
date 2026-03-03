import express from "express";
import {
  addPatient,
  getPatients,
  getPatientsBySpecialization
} from "../contoller/patientController.js";

const router = express.Router();

router.post("/patients", addPatient); // Add patient
router.get("/patients", getPatients); // Get all patients
router.get("/patients/specialization/:specialization", getPatientsBySpecialization); // Filter by specialization

export default router;
