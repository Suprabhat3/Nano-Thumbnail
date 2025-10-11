import { NextResponse } from 'next/server';
import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
  Part,
} from '@google/generative-ai';

// Initialize the Google AI client with the API key
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || '');

/**
 * Helper function to extract the MIME type and pure Base64 data from a data URL.
 */
function parseBase64Image(base64String: string) {
  const matches = base64String.match(/^data:(.+);base64,(.+)$/);
  if (!matches || matches.length !== 3) {
    throw new Error('Invalid base64 string format. Expected "data:image/...;base64,..."');
  }
  
  const mimeType = matches[1];
  const data = matches[2];
  
  // Validate MIME type is an image
  if (!mimeType.startsWith('image/')) {
    throw new Error(`Invalid MIME type: ${mimeType}. Expected an image type (image/png, image/jpeg, etc.)`);
  }
  
  return {
    mimeType,
    data,
  };
}

export async function POST(request: Request) {
  // Check if API key is configured
  if (!process.env.GOOGLE_API_KEY) {
    return NextResponse.json(
      { error: 'Server configuration error: Google AI API key not found.' },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const { image, secondImage } = body;

    // Validate both images are provided
    if (!image || typeof image !== 'string') {
      return NextResponse.json(
        { error: 'First image is required.' },
        { status: 400 }
      );
    }

    if (!secondImage || typeof secondImage !== 'string') {
      return NextResponse.json(
        { error: 'Second image is required for merging.' },
        { status: 400 }
      );
    }

    // Parse both base64 images
    const parsedFirstImage = parseBase64Image(image);
    const parsedSecondImage = parseBase64Image(secondImage);

    // Prepare image parts for API
    const firstImagePart: Part = {
      inlineData: {
        mimeType: parsedFirstImage.mimeType,
        data: parsedFirstImage.data,
      },
    };

    const secondImagePart: Part = {
      inlineData: {
        mimeType: parsedSecondImage.mimeType,
        data: parsedSecondImage.data,
      },
    };

    // Initialize the model with safety settings
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash-image',
      safetySettings: [
        { 
          category: HarmCategory.HARM_CATEGORY_HARASSMENT, 
          threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE 
        },
        { 
          category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, 
          threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE 
        },
        { 
          category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, 
          threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE 
        },
        { 
          category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, 
          threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE 
        },
      ],
    });

    // Prompt for merging two images
    const prompt = `
Create a 4K HD realistic polaroid-style photograph of the people in the provided images. They are posing together. Keep the faces unchanged, and consistent lighting, with a white curtain backdrop, like a cozy candid film photo.
    `;

    // Generate the merged image
    console.log('Sending merge request to Gemini API with both images...');
    const result = await model.generateContent([
      prompt,
      firstImagePart,
      secondImagePart,
    ]);

    const response = result.response;

    // Extract the image from the response
    const generatedContent = response.candidates?.[0]?.content;
    const imageResponsePart = generatedContent?.parts.find(part => part.inlineData);

    // Handle case where no image was returned
    if (!imageResponsePart || !imageResponsePart.inlineData) {
      const textResponse = response.text();
      console.error("API Error: Gemini did not return an image.", textResponse);
      
      // Check if content was blocked by safety filters
      const blockReason = response.candidates?.[0]?.finishReason;
      if (blockReason === 'SAFETY') {
        throw new Error('Image processing was blocked by safety filters. Please try different photos.');
      }
      
      throw new Error(
        `Unable to merge the images. The AI did not generate a result. This may be due to image quality or content restrictions.`
      );
    }
    
    // Construct the base64 data URL for the processed image
    const inlineData = imageResponsePart.inlineData;
    const newImageDataUrl = `data:${inlineData.mimeType};base64,${inlineData.data}`;

    console.log('Images merged successfully');
    return NextResponse.json({
      success: true,
      message: 'Images merged successfully.',
      processedImage: newImageDataUrl,
    });

  } catch (error) {
    // Enhanced error logging and handling
    console.error('Error in /api/merge:', error);
    
    // Determine error type and provide appropriate message
    let errorMessage = 'An unexpected error occurred while merging your images.';
    let statusCode = 500;

    if (error instanceof Error) {
      errorMessage = error.message;
      
      // Handle specific error cases
      if (errorMessage.includes('safety filters')) {
        statusCode = 400;
      } else if (errorMessage.includes('Invalid base64') || errorMessage.includes('Invalid MIME type')) {
        statusCode = 400;
        errorMessage = 'Invalid image format. Please upload valid PNG, JPEG, or WEBP images.';
      } else if (errorMessage.includes('API key')) {
        statusCode = 500;
        errorMessage = 'Server configuration error. Please contact support.';
      }
    }

    return NextResponse.json({ 
      success: false,
      error: errorMessage 
    }, { 
      status: statusCode 
    });
  }
}