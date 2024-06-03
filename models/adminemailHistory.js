import mongoose from 'mongoose';

const emailHistorySchema = new mongoose.Schema({
  userEmail: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const EmailHistory = mongoose.model('adminemailHistory', emailHistorySchema);

export default EmailHistory;