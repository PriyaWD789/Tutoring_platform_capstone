const router = require('express').Router();
const { protect, adminOnly } = require('../middleware/auth');
const auth = require('../controllers/authController');
const booking = require('../controllers/bookingController');
const content = require('../controllers/contentController');

router.post('/auth/signup', auth.signup);
router.post('/auth/login', auth.login);
router.get('/auth/me', protect, auth.me);

router.get('/classes', content.getClasses);
router.get('/notes', content.getNotes);

router.post('/bookings', protect, booking.createBooking);
router.get('/bookings/mine', protect, booking.myBookings);
router.get('/bookings/stats', protect, adminOnly, booking.stats);
router.get('/bookings', protect, adminOnly, booking.allBookings);
router.patch('/bookings/:id', protect, adminOnly, booking.updateBooking);

router.post('/messages', protect, content.createMessage);
router.get('/messages', protect, adminOnly, content.getMessages);

router.post('/feedback', content.createFeedback);
router.get('/feedback', protect, adminOnly, content.getFeedback);

module.exports = router;