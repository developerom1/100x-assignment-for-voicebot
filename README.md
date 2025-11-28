# Voice Bot - BLACKBOXAI Responder

A voice bot web application that responds to questions as BLACKBOXAI, a highly skilled software engineer. It uses speech recognition for input and text-to-speech for output.

## Demo

Direct link to the deployed app: [https://voice-amdk2ae65-mishraomjee98-6058s-projects.vercel.app](https://voice-amdk2ae65-mishraomjee98-6058s-projects.vercel.app)

## Features

- Voice input using Web Speech API
- AI-powered responses using Hugging Face's DialoGPT-medium model
- Text-to-speech output
- No API key required for users
- Universally user-friendly

## How to Use

1. Click the "Start Voice Interaction" button.
2. Speak your question (e.g., "What’s your #1 superpower?").
3. The bot will respond verbally as BLACKBOXAI.

## Local Setup

### Prerequisites

- Node.js installed
- Git

### Backend Setup

1. Clone the repository:
   ```
   git clone https://github.com/developerom1/100x-assignment-for-voicebot.git
   cd 100x-assignment-for-voicebot
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up environment variable:
   - Create a `.env` file in the root directory
   - Add your Hugging Face API key: `HF_API_KEY=your_api_key_here`

4. Run the server:
   ```
   npm start
   ```

The backend will run on http://localhost:3000

### Frontend

The frontend is served statically by the backend. Open http://localhost:3000 in your browser.

## Technologies Used

- Node.js
- Express.js
- Axios
- Web Speech API
- Hugging Face Inference API
- Vercel for deployment

## API Endpoint

- POST /chat: Accepts { "question": "your question" } and returns { "answer": "response" }

## Deployment

The app is deployed on Vercel. To deploy your own version:

1. Fork this repository
2. Connect to Vercel
3. Set HF_API_KEY environment variable in Vercel dashboard
4. Deploy

## Sample Questions

- What should we know about your life story in a few sentences?
- What’s your #1 superpower?
- What are the top 3 areas you’d like to grow in?
- What misconception do your coworkers have about you?
- How do you push your boundaries and limits?
