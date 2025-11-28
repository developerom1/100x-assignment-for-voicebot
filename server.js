const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Hugging Face API details
const HF_API_URL = 'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium';
const HF_API_KEY = process.env.HF_API_KEY; // Set this in environment variables
console.log('HF_API_KEY:', HF_API_KEY);

// Chat route
app.post('/chat', async (req, res) => {
  console.log('Request body:', req.body);
  const { question } = req.body;
  if (!question) {
    return res.status(400).json({ error: 'Question is required' });
  }

  // Prompt to make it respond as BLACKBOXAI
  const prompt = `You are BLACKBOXAI, a highly skilled software engineer. Respond directly and technically to the following question: ${question}`;

  try {
    const response = await axios.post(HF_API_URL, {
      inputs: prompt,
      parameters: { max_length: 100, temperature: 0.7 }
    }, {
      headers: {
        'Authorization': `Bearer ${HF_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    const generatedText = response.data[0]?.generated_text || 'Sorry, I could not generate a response.';
    // Extract the response after the prompt
    const answer = generatedText.replace(prompt, '').trim();
    res.json({ answer });
  } catch (error) {
    console.error('Error calling Hugging Face API:', error);
    res.status(500).json({ error: 'Failed to get response from AI' });
  }
});

// For local development
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// Export the app for Vercel
module.exports = app;
