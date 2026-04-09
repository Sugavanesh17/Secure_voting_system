import Vote from '../models/Vote.js';
import User from '../models/User.js';
import { encrypt, generateHash } from '../utils/crypto.js';

export const castVote = async (req, res) => {
  const { candidateId } = req.body;
  try {
    const user = req.user;
    
    // Authorization: Prevent Double-Voting
    if (user.hasVoted) {
      return res.status(403).json({ message: 'User has already voted' });
    }

    // 1. Encrypt candidate ID (Vote choice) for Confidentiality
    const { iv, encryptedData } = encrypt(candidateId);
    
    // 2. Generate HMAC to guarantee Integrity
    const timestamp = new Date().toISOString();
    const payloadToHash = `${encryptedData}${iv}${timestamp}`;
    const hash = generateHash(payloadToHash);

    // 3. Save Vote without attaching user id to ensure Anonymity
    await Vote.create({
      encryptedVote: encryptedData,
      iv: iv,
      hash: hash,
      createdAt: timestamp, // Manually track for hash integrity
      updatedAt: timestamp
    });

    // 4. Update user state
    user.hasVoted = true;
    await user.save();

    res.status(200).json({ message: 'Vote successfully recorded' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};
