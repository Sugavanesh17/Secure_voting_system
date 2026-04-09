import crypto from 'crypto';
import dotenv from 'dotenv';
dotenv.config();

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY;
const HASH_SECRET = process.env.HASH_SECRET;
const IV_LENGTH = 16;

/**
 * Encrypts a plaintext string using AES-256-CBC
 */
export function encrypt(text) {
  let iv = crypto.randomBytes(IV_LENGTH);
  let cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY, 'hex'), iv);
  let encrypted = cipher.update(text);
  encrypted = Buffer.concat([encrypted, cipher.final()]);
  return { 
    iv: iv.toString('hex'), 
    encryptedData: encrypted.toString('hex') 
  };
}

/**
 * Decrypts hex string using AES-256-CBC
 */
export function decrypt(text, ivHex) {
  let iv = Buffer.from(ivHex, 'hex');
  let encryptedText = Buffer.from(text, 'hex');
  let decipher = crypto.createDecipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY, 'hex'), iv);
  let decrypted = decipher.update(encryptedText);
  decrypted = Buffer.concat([decrypted, decipher.final()]);
  return decrypted.toString();
}

/**
 * Generates an HMAC SHA-256 hash using HASH_SECRET
 */
export function generateHash(payload) {
  return crypto.createHmac('sha256', Buffer.from(HASH_SECRET, 'hex')).update(payload).digest('hex');
}
