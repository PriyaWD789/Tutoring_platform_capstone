const Booking = require('../models/Booking');
const Class = require('../models/Class');
const sendEmail = require('../utils/sendEmail');

exports.createBooking = async (req, res) => {
  const { classId, preferredSlot, note } = req.body;
  if (!classId || !preferredSlot) return res.status(400).json({ message: 'Class and preferred slot are required' });
  if (!(await Class.findById(classId))) return res.status(404).json({ message: 'Class not found' });
  const booking = await Booking.create({
    student: req.user._id,
    classItem: classId,
    preferredSlot,
    note,
  });
  res.status(201).json(booking);
};

exports.myBookings = async (req, res) => {
  const bookings = await Booking.find({ student: req.user._id })
    .populate('classItem', 'title mode')
    .sort('-createdAt');
  res.json(bookings);
};

exports.allBookings = async (req, res) => {
  const bookings = await Booking.find()
    .populate('student', 'name email')
    .populate('classItem', 'title mode')
    .sort('-createdAt');
  res.json(bookings);
};

exports.updateBooking = async (req, res) => {
  const { status, meetLink } = req.body;
  if (!['accepted', 'rejected'].includes(status)) {
    return res.status(400).json({ message: 'Status must be accepted or rejected' });
  }
  const meetRegex = /^https:\/\/meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}(\?.*)?$/;
  if (status === 'accepted' && meetLink && !meetRegex.test(meetLink)) {
    return res.status(400).json({ message: 'Enter a valid Google Meet link' });
  }
  
  const booking = await Booking.findById(req.params.id)
    .populate('student', 'name email')
    .populate('classItem', 'title');
  if (!booking) return res.status(404).json({ message: 'Booking not found' });

  booking.status = status;
  if (meetLink) booking.meetLink = meetLink;
  await booking.save();

  const first = booking.student.name.split(' ')[0];
  let emailSent = false;
  if (status === 'accepted') {
    emailSent = await sendEmail(
      booking.student.email,
      `Your ${booking.classItem.title} class is confirmed`,
      `Hi ${first},\n\nYour request for ${booking.classItem.title} is accepted.\nSlot: ${booking.preferredSlot}\nMeet link: ${booking.meetLink || 'will be shared soon'}\n\nSee you in class.`
    );
  } else {
    emailSent = await sendEmail(
      booking.student.email,
      `Update on your ${booking.classItem.title} request`,
      `Hi ${first},\n\nI could not take up your request for ${booking.classItem.title} at ${booking.preferredSlot}. Feel free to book another slot.`
    );
  }
  res.json({ booking, emailSent });
};

exports.stats = async (req, res) => {
  const classes = await Class.find();
  const rows = await Booking.aggregate([
    { $group: { _id: { c: '$classItem', s: '$status' }, n: { $sum: 1 } } },
  ]);
  const result = classes.map((c) => {
    const count = (s) => rows.find((r) => String(r._id.c) === String(c._id) && r._id.s === s)?.n || 0;
    return { classId: c._id, title: c.title, pending: count('pending'), accepted: count('accepted') };
  });
  res.json(result);
};