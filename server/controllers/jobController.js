
const Job = require("../models/Job");

// 1. Add a job application
const addJob = async (req, res) => {
  try {
    const { company, role, package: salary, location, status, appliedDate, notes } = req.body;

    if (!company || !role) {
      return res.status(400).json({
        message: "Company and role are required"
      });
    }

    const job = await Job.create({
      user: req.user.id,
      company,
      role,
      package: salary,
      location,
      status,
      appliedDate,
      notes
    });

    res.status(201).json({
      message: "Job application added successfully",
      job
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add job application"
    });
  }
};

// 2. Get all applications of logged-in user
const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ user: req.user.id }).sort({
      createdAt: -1
    });

    res.status(200).json({
      count: jobs.length,
      jobs
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch job applications"
    });
  }
};

// 3. Update a job application
const updateJob = async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!job) {
      return res.status(404).json({
        message: "Job application not found"
      });
    }

    const allowedFields = [
      "company",
      "role",
      "package",
      "location",
      "status",
      "appliedDate",
      "notes"
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        job[field] = req.body[field];
      }
    });

    await job.save();

    res.status(200).json({
      message: "Job application updated successfully",
      job
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update job application"
    });
  }
};

// 4. Delete a job application
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!job) {
      return res.status(404).json({
        message: "Job application not found"
      });
    }

    res.status(200).json({
      message: "Job application deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete job application"
    });
  }
};

module.exports = {
  addJob,
  getJobs,
  updateJob,
  deleteJob
};
