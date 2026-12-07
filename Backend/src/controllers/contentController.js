const Class = require('../models/Class');
const Note = require('../models/Note');
const Message = require('../models/Message');
const Feedback = require('../models/Feedback');

exports.getClasses = async (req, res) => res.json(await Class.find());

exports.getNotes = async (req, res) => res.json(await Note.find());

exports.createMessage = async (req, res) => {
  if (!req.body.text) return res.status(400).json({ message: 'Message cannot be empty' });
  const msg = await Message.create({ student: req.user._id, text: req.body.text });
  res.status(201).json(msg);
};

exports.getMessages = async (req, res) => {
  res.json(await Message.find().populate('student', 'name email').sort('-createdAt'));
};

exports.createFeedback = async (req, res) => {
  const { name, rating, comment } = req.body;
  if (!name || !rating) return res.status(400).json({ message: 'Name and rating are required' });
  res.status(201).json(await Feedback.create({ name, rating, comment }));
};

exports.getFeedback = async (req, res) => res.json(await Feedback.find().sort('-createdAt'));