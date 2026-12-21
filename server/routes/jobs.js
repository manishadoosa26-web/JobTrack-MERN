const express = require("express");
const router = express.Router();
const Job = require("../models/Job");

// GET: Fetch all jobs
router.get("/", async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });
        res.status(200).json(jobs);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch jobs" });
    }
});

// POST: Add a new job
router.post("/", async (req, res) => {
    try {
        const { company, role, location, salary, appliedDate, status, jobLink } = req.body;

        if (!company || !role) {
            return res.status(400).json({
                message: "Company and role are required"
            });
        }

        const newJob = new Job({
            company,
            role,
            location,
            salary,
            appliedDate,
            status,
            jobLink
        });

        const savedJob = await newJob.save();

        res.status(201).json(savedJob);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// PUT: Update a job
router.put("/:id", async (req, res) => {
    try {
        const updatedJob = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedJob) {
            return res.status(404).json({ message: "Job not found" });
        }

        res.status(200).json(updatedJob);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE: Delete a job
router.delete("/:id", async (req, res) => {
    try {
        const deletedJob = await Job.findByIdAndDelete(req.params.id);

        if (!deletedJob) {
            return res.status(404).json({ message: "Job not found" });
        }

        res.status(200).json({ message: "Job deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;