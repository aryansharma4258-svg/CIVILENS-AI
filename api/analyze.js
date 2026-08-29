import { GoogleGenAI } from '@google/genai';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { imageBase64 } = req.body;
    
    if (!imageBase64) {
      return res.status(400).json({ error: 'Image is required' });
    }

    // Retrieve API key from environment variables
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Return mock data for local development when no API key is set
      const mockResult = {
        issue: 'Pothole on Main St',
        category: 'Road Infrastructure',
        severity: 'Medium',
        confidence: 85,
        description: 'A large pothhole causing water accumulation.',
        risk: 'Vehicle damage and accidents.',
        recommendedAuthority: 'Municipal Roads Department',
        suggestedAction: 'Repair pothole within 5 days.'
      };
      return res.status(200).json(mockResult);
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `
You are an AI civic issue assessor. Look at the image and provide a structured JSON response identifying the primary civic issue.

Allowed categories:
Road Infrastructure, Waste Management, Street Lighting, Drainage, Water Infrastructure, Public Safety, Public Infrastructure, Other

Return ONLY a JSON object with NO markdown wrapping, following this EXACT structure:
{
  "issue": "Brief name of the issue",
  "category": "One of the allowed categories",
  "severity": "Low | Medium | High | Critical",
  "confidence": number between 0 and 100,
  "description": "Visual explanation of the issue seen",
  "risk": "Potential risk to public/vehicles",
  "recommendedAuthority": "e.g. Municipal Corporation",
  "suggestedAction": "e.g. Immediate repair required"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: [
        { role: 'user', parts: [
          { text: prompt },
          { inlineData: { data: imageBase64, mimeType: 'image/jpeg' } }
        ]}
      ],
      config: {
        responseMimeType: 'application/json',
      }
    });

    const resultText = response.text;
    const jsonResult = JSON.parse(resultText);

    return res.status(200).json(jsonResult);
  } catch (error) {
    console.error('Analyze API error:', error);
    return res.status(500).json({ error: 'Failed to analyze image' });
  }
}
