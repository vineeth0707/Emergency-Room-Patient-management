import express from "express"
import connectDB from "./utils/db.js";
import dotenv from "dotenv"
import cors from "cors";
import router from "./route/User.js";
import patientRouter from "./route/patientRoutes.js";
const app = express();
const port = 3000;

// Middleware to parse JSON
app.use(express.json());

// CORS middleware
app.use(cors({
  origin: "http://localhost:5173", // allow your frontend origin
  credentials: true
}));

dotenv.config();
// Basic route
app.get('/', (req, res) => {
  res.send('Hello World from server!');
});

// Test route to check if routing works
app.get('/api/test', (req, res) => {
  res.json({ message: 'Test route working' });
});

app.use("/api",router)
app.use("/api",patientRouter)
connectDB();

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
