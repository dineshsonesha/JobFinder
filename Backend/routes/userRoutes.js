const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const User = require('../models/User');
const Notification = require('../models/Notification');
const Job = require('../models/Job');
const { protect } = require('../middleware/authMiddleware');

// Get user profile
router.get('/profile', protect, async (req, res) => {
  res.json(req.user);
});

// Save a job
router.post('/save/:id', protect, async (req, res) => {
  try {
    const jobId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({ message: 'Invalid Job ID format' });
    }

    const user = await User.findById(req.user._id);
    const isAlreadySaved = user.savedJobs.some(id => id.toString() === jobId);
    
    if (!isAlreadySaved) {
      user.savedJobs.push(jobId);
      await user.save();
    }
    
    res.json(user.savedJobs);
  } catch (err) {
    console.error('Save Job Error:', err);
    res.status(500).json({ message: err.message });
  }
});

// Unsave a job
router.delete('/save/:id', protect, async (req, res) => {
  try {
    const jobId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({ message: 'Invalid Job ID format' });
    }

    const user = await User.findById(req.user._id);
    user.savedJobs = user.savedJobs.filter(id => id.toString() !== jobId);
    await user.save();
    res.json(user.savedJobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get saved jobs
router.get('/saved', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('savedJobs');
    res.json(user.savedJobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Apply for a job
router.post('/apply/:id', protect, async (req, res) => {
  try {
    const jobId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({ message: 'Invalid Job ID format' });
    }

    const user = await User.findById(req.user._id);
    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    
    const isAlreadyApplied = user.appliedJobs.some(id => id.toString() === jobId);

    if (!isAlreadyApplied) {
      user.appliedJobs.push(jobId);
      await user.save();

      // Create Notification
      await Notification.create({
        user: user._id,
        title: 'Application Submitted',
        body: `You have successfully applied for the ${job.title} position at ${job.company}.`,
        type: 'application'
      });
    }
    res.json(user.appliedJobs);
  } catch (err) {
    console.error('Apply Job Error:', err);
    res.status(500).json({ message: err.message });
  }
});

// Update user profile
router.put('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user) {
      user.name = req.body.name || user.name;
      user.resume = req.body.resume || user.resume;
      user.experience = req.body.experience || user.experience;
      user.education = req.body.education || user.education;
      user.skills = req.body.skills || user.skills;
      user.certifications = req.body.certifications || user.certifications;
      user.languages = req.body.languages || user.languages;

      const updatedUser = await user.save();
      res.json(updatedUser);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
