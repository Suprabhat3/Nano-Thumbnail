// pages/api/decrement-token.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { db } from '@/lib/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const { userId } = req.body;
  if (!userId) return res.status(400).json({ error: 'Missing userId' });
  try {
    const userRef = doc(db, 'users', userId);
    const userDoc = await getDoc(userRef);
    if (!userDoc.exists()) return res.status(404).json({ error: 'User not found' });
    const { tokens } = userDoc.data() || {};
    if (tokens <= 0) return res.status(400).json({ error: 'Insufficient balance' });
    await updateDoc(userRef, { tokens: tokens - 1 });
    res.status(200).json({ tokens: tokens - 1 });
  } catch (err) {
    res.status(500).json({ error: 'Failed to decrement token' });
  }
}
