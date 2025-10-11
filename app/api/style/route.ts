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
  return {
    mimeType: matches[1],
    data: matches[2],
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
    const { image } = body;

    // Validate input
    if (!image || typeof image !== 'string') {
      return NextResponse.json(
        { error: 'A valid base64 image string is required.' },
        { status: 400 }
      );
    }

    // Parse the base64 image
    const parsedImage = parseBase64Image(image);

    // Prepare image part for API
    const imagePart: Part = {
      inlineData: {
        mimeType: parsedImage.mimeType,
        data: parsedImage.data,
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
      // Remove responseMimeType - it's not supported for image generation
    });

    // Enhanced prompt for anime-style image generation
    const prompt = `
Transform this image into a high-fashion celebrity portrait as seen in Vogue or Harper’s Bazaar. Use cinematic, soft-dramatic studio lighting with a three-point setup: key light for sculpted facial highlights, subtle fill to soften shadows, and a rim light to separate the subject from the background. The face should be sharp, clear, and glowing—flawless but natural skin (no plastic look), well-defined eyes with catchlights, soft lips, and refined features. Keep the original pose and expression, but elevate the styling: elegant hair, minimal yet polished makeup, and sophisticated attire. Background should be clean, softly blurred (shallow depth of field), in muted tones like charcoal, cream, or slate gray. Overall mood: confident, luxurious, and timeless.
    `;

    // Generate the processed image
    console.log('Sending request to Gemini API...');
    const result = await model.generateContent({
      contents: [
        {
          role: 'user',
          parts: [
            { text: prompt },
            imagePart,
          ],
        },
      ],
    });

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
        throw new Error('Image processing was blocked by safety filters. Please try a different photo.');
      }
      
      throw new Error(
        `Unable to process the image. The AI did not generate a result. This may be due to image quality or content restrictions.`
      );
    }
    
    // Construct the base64 data URL for the processed image
    const inlineData = imageResponsePart.inlineData;
    const newImageDataUrl = `data:${inlineData.mimeType};base64,${inlineData.data}`;

    console.log('Image processed successfully');
    return NextResponse.json({
      success: true,
      message: 'Image processed successfully.',
      processedImage: newImageDataUrl,
    });

  } catch (error) {
    // Enhanced error logging and handling
    console.error('Error in /api/image:', error);
    
    // Determine error type and provide appropriate message
    let errorMessage = 'An unexpected error occurred while processing your image.';
    let statusCode = 500;

    if (error instanceof Error) {
      errorMessage = error.message;
      
      // Handle specific error cases
      if (errorMessage.includes('safety filters')) {
        statusCode = 400;
      } else if (errorMessage.includes('Invalid base64')) {
        statusCode = 400;
        errorMessage = 'Invalid image format. Please upload a valid PNG, JPEG, or WEBP image.';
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