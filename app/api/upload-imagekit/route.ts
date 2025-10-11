// app/api/upload-imagekit/route.ts
import { NextRequest, NextResponse } from 'next/server';
import ImageKit from 'imagekit';

// Initialize ImageKit
const imagekit = new ImageKit({
  publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
  urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!,
});

export async function POST(request: NextRequest) {
  try {
    const { image, fileName } = await request.json();

    if (!image || !fileName) {
      return NextResponse.json(
        { error: 'Image and fileName are required' },
        { status: 400 }
      );
    }

    // Upload to ImageKit
    const uploadResponse = await imagekit.upload({
      file: image, // base64 string
      fileName: fileName,
      folder: '/ai-editor-images', // Optional: organize images in a folder
    });

    return NextResponse.json({
      success: true,
      url: uploadResponse.url,
      fileId: uploadResponse.fileId,
      name: uploadResponse.name,
    });
  } catch (error: any) {
    console.error('ImageKit upload error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to upload to ImageKit' },
      { status: 500 }
    );
  }
}