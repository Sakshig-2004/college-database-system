const express = require('express');
const router = express.Router();
const Notice = require('../models/Notice');


router.get('/', async (req, res) => {
  try {
    const notices = await Notice.find().sort({ date: -1 });
    res.json(notices);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get('/faculty', async (req, res) => {
  try {
    const notices = await Notice.find({
      $or: [{ target: 'faculty' }, { target: 'all' }]
    }).sort({ date: -1 });
    res.json(notices);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});




router.get('/student', async (req, res) => {
  try {
    const notices = await Notice.find({
      $or: [{ target: 'student' }, { target: 'all' }]
    }).sort({ date: -1 });
    res.json(notices);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



router.post('/', async (req, res) => {
  try {
    const newNotice = new Notice(req.body);
    await newNotice.save();
    res.json({ message: 'Notice Added', notice: newNotice });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.put('/:id', async (req, res) => {
  try {
    const updatedNotice = await Notice.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Notice Updated', notice: updatedNotice });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.delete('/:id', async (req, res) => {
  try {
    await Notice.findByIdAndDelete(req.params.id);
    res.json({ message: 'Notice Deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/test', (req, res) => {
  res.send('✅ Notice Test Working');
});


module.exports = router;
