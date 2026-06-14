const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');
const { getUsers, getRequests, getAnalytics, getReturnTimeline } = require('../controllers/adminController');
const Request = require('../models/Request');
const Book = require('../models/Book');

router.use(authMiddleware, adminMiddleware);

router.get('/users', getUsers);
router.get('/requests', getRequests);
router.get('/analytics', getAnalytics);
router.get('/return-timeline', getReturnTimeline);

// Admin: update request status (used by useMarkBookReturned and useUpdateRequestStatus)
router.patch('/requests/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Pending', 'Approved', 'Procured', 'Rejected', 'Returned'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }
    const request = await Request.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('userId', '-passwordHash').populate('selectedBookIds');
    if (!request) return res.status(404).json({ success: false, message: 'Request not found' });
    return res.json({ success: true, request });
  } catch (err) {
    console.error('[Admin] UpdateRequestStatus error:', err);
    return res.status(500).json({ success: false, message: err.message });
  }
});

// Admin: set return date for a request
router.patch('/requests/:id/return-date', async (req, res) => {
  try {
    const { returnDate } = req.body;
    const request = await Request.findById(req.params.id);
    if (!request) return res.status(404).json({ success: false, message: 'Request not found' });
    // Update returnDate on all selectedBooks in the request
    request.selectedBooks = request.selectedBooks.map(b => ({ ...b, returnDate: new Date(returnDate) }));
    await request.save();
    return res.json({ success: true, request });
  } catch (err) {
    console.error('[Admin] SetReturnDate error:', err);
    return res.status(500).json({ success: false, message: err.message });
  }
});

// Admin: seed/bulk books
router.post('/books/seed', async (req, res) => {
  try {
    const { books } = req.body;
    if (!Array.isArray(books) || books.length === 0) {
      return res.status(400).json({ success: false, message: 'books array required' });
    }
    const inserted = await Book.insertMany(books, { ordered: false });
    return res.json({ success: true, inserted: inserted.length });
  } catch (err) {
    console.error('[Admin] SeedBooks error:', err);
    return res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
