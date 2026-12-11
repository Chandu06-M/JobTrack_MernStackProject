
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  addJob,
  getJobs,
  updateJob,
  deleteJob
} = require("../controllers/jobController");

// All routes below require login
router.use(protect);

// Add a job
router.post("/", addJob);

// Get all jobs
router.get("/", getJobs);

// Update a job
router.put("/:id", updateJob);

// Delete a job
router.delete("/:id", deleteJob);

module.exports = router;
