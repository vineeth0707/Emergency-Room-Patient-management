import PatientForm from "../model/PatientForm.js";
// Add a new patient
export const addPatient = async (req, res) => {
  try {
    const { name, description, severity, adharNumber, specialization } = req.body;

    // Basic validation
    if (!name || !description || !severity || !adharNumber || !specialization) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Optional: Aadhaar number format check (12 digits)
    if (!/^\d{12}$/.test(adharNumber)) {
      return res.status(400).json({ error: "Invalid Aadhaar number format (must be 12 digits)" });
    }

    const newPatient = new PatientForm({
      name,
      description,
      severity,
      adharNumber,
      specialization
    });

    await newPatient.save();
    res.status(201).json({ message: "Patient record cpatientsreated", patient: newPatient });
  } catch (error) {
    console.error("Error adding patient:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// Get all patients
export const getPatients = async (req, res) => {
  try {
    const patients = await PatientForm.find();
    res.status(200).json(patients);
  } catch (error) {
    console.error("Error fetching patients:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// Get patients by specialization
export const getPatientsBySpecialization = async (req, res) => {
  try {
    const { specialization } = req.params;
    const patients = await PatientForm.find({ specialization });
    res.status(200).json(patients);
  } catch (error) {
    console.error("Error filtering patients:", error);
    res.status(500).json({ error: "Server error" });
  }
};
