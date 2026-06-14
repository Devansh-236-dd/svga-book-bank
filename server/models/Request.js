const mongoose = require('mongoose');

const selectedBookSchema = new mongoose.Schema(
  {
    title: String,
    author: String,
    edition: String,
    publisher: String,
    issueDate: Date,
    returnDate: Date,
    returned: { type: Boolean, default: false },
  },
  { _id: false }
);

const requestedBookSchema = new mongoose.Schema(
  {
    title: String,
    author: String,
    edition: String,
    publisher: String,
    note: String,
  },
  { _id: false }
);

const requestSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    studentName: { type: String },
    studentEmail: { type: String },
    studentCourse: { type: String },
    studentId: { type: String },
    selectedBookIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }],
    selectedBooks: [selectedBookSchema],
    requestedBooks: [requestedBookSchema],
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Procured', 'Rejected', 'Returned'],
      default: 'Pending',
    },
    challanGenerated: { type: Boolean, default: false },
    challanData: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Request', requestSchema);
