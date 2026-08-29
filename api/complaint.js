import { GoogleGenAI } from '@google/genai';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { issue, category, severity, description, risk, recommendedAuthority, location } = req.body;
    
    if (!issue) {
      return res.status(400).json({ error: 'Issue details are required' });
    }


    // Retrieve API key from environment variables
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // No API key configured – return mock complaint for local testing
      const mockComplaint = {
        title: `Formal Complaint: ${issue}`,
        complaint: `To Whom It May Concern,\n\nI am writing to formally report a civic issue of category "${category}" with ${severity} severity.\n\n${description}\n\nPotential Risk: ${risk}\n\nImmediate action is requested from ${recommendedAuthority}.\n\nThank you for your prompt attention to this matter.`,
        priority: severity || 'Medium'
      };
      return res.status(200).json(mockComplaint);
    }


    const ai = new GoogleGenAI({ apiKey });
    
    let locationText = 'Location not provided.';
    if (location && location.latitude && location.longitude) {
      locationText = `Latitude: ${location.latitude}, Longitude: ${location.longitude}`;
    }

    const prompt = `
Generate a formal, actionable, concise civic complaint based on the following details:
Issue: ${issue}
Category: ${category}
Severity: ${severity}
Description: ${description}
Risk: ${risk}
Authority: ${recommendedAuthority}
Location: ${locationText}

Return ONLY a JSON object with NO markdown wrapping, following this EXACT structure:
{
  "title": "Clear, formal title for the complaint",
  "complaint": "The full text of the complaint, formal and factual",
  "priority": "Low | Medium | High | Critical"
}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: [
        { role: 'user', parts: [
          { text: prompt }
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
    console.error('Complaint API error:', error);
    return res.status(500).json({ error: 'Failed to generate complaint' });
  }
}
