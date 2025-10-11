// File path: app/api/save-to-firebase/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

if (!getApps().length) {
  try {
    initializeApp({
      credential: cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      }),
    });
  } catch (error) {
    console.error('Firebase admin initialization error:', error);
  }
}

const db = getFirestore();

export async function POST(request: NextRequest) {
  try {
    const { imageUrl, editMode, timestamp, userId } = await request.json();

    if (!imageUrl) {
      return NextResponse.json(
        { error: 'Image URL is required' },
        { status: 400 }
      );
    }

    // Save to Firebase Firestore with user ID
    const docRef = await db.collection('processed-images').add({
      imageUrl,
      editMode,
      timestamp: timestamp || Date.now(),
      createdAt: new Date().toISOString(),
      userId: userId || 'anonymous', // Add user ID
    });

    return NextResponse.json({
      success: true,
      documentId: docRef.id,
      message: 'Image URL saved successfully',
    });
  } catch (error: any) {
    console.error('Firebase save error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to save to Firebase' },
      { status: 500 }
    );
  }
}

// Add GET endpoint to fetch user images
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    // Fetch images for specific user
    const snapshot = await db
      .collection('processed-images')
      .where('userId', '==', userId)
      .orderBy('timestamp', 'desc')
      .get();

    const images = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return NextResponse.json({
      success: true,
      images,
    });
  } catch (error: any) {
    console.error('Firebase fetch error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch images' },
      { status: 500 }
    );
  }
}