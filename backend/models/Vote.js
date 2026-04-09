import mongoose from 'mongoose';

const voteSchema = new mongoose.Schema({
  encryptedVote: {
    type: String,
    required: true
  },
  iv: {
    type: String,
    required: true
  },
  hash: {
    type: String,
    required: true
  }
}, { timestamps: true });

export default mongoose.model('Vote', voteSchema);
