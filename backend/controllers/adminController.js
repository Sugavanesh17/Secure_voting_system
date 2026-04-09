import Vote from '../models/Vote.js';
import { decrypt, generateHash } from '../utils/crypto.js';

export const getResults = async (req, res) => {
  try {
    const votes = await Vote.find({});
    
    let tally = {};
    let tamperedCount = 0;
    let tamperedLogs = []; // Array to store logs of tampered records

    votes.forEach(vote => {
      // 1. Verify Integrity (detect database manipulation)
      const timestampToUse = vote.createdAt ? new Date(vote.createdAt).toISOString() : new Date(vote.updatedAt).toISOString();
      const payloadToHash = `${vote.encryptedVote}${vote.iv}${timestampToUse}`;
      const calculatedHash = generateHash(payloadToHash);
      
      if (calculatedHash !== vote.hash) {
        tamperedCount++;
        tamperedLogs.push({
          id: vote._id.toString(),
          timestamp: timestampToUse,
          reason: "HMAC Signature Mismatch (Object Mutated)"
        });
        return; // Exclude from valid tally
      }

      // 2. Decrypt Vote
      try {
        const candidateId = decrypt(vote.encryptedVote, vote.iv);
        if (tally[candidateId]) {
          tally[candidateId]++;
        } else {
          tally[candidateId] = 1;
        }
      } catch (decryptionError) {
        tamperedCount++; // Decryption failure implies corruption or tampering
        tamperedLogs.push({
          id: vote._id.toString(),
          timestamp: timestampToUse,
          reason: "AES Decryption Failure (Cipher Corruption)"
        });
      }
    });

    res.json({
      tally,
      totalVotes: votes.length,
      tamperedCount,
      tamperedLogs
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};
