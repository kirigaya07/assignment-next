# AI Fitness Coach

A full-stack AI-powered fitness coaching web application built with Next.js, TypeScript, and Tailwind CSS. Get personalized workout plans, diet recommendations, and motivation tips powered entirely by OpenAI.

## Features

- 🤖 **AI-Powered Plan Generation**: Personalized workout and diet plans based on your profile
- 🎙️ **Text-to-Speech**: Listen to your workout and diet plans using OpenAI TTS
- 🖼️ **AI Image Generation**: Visual demonstrations of exercises and meals
- 📄 **PDF Export**: Download your fitness plan as a PDF
- 💾 **Save Plans**: Store your plans locally for future reference
- 🌓 **Dark Mode**: Toggle between light and dark themes
- 📱 **Fully Responsive**: Works seamlessly on all devices
- ✨ **Smooth Animations**: Beautiful UI with Framer Motion

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: ShadCN UI
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **AI**: OpenAI (GPT-4, GPT-4o mini TTS, DALL-E 3)
- **PDF**: jsPDF + html2canvas

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- OpenAI API key

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd ai-fitness-coach
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_TTS_MODEL=gpt-4o-mini-tts
OPENAI_TTS_VOICE=alloy
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── generate-plan/     # AI plan generation endpoint
│   │   ├── text-to-speech/    # OpenAI TTS endpoint
│   │   ├── generate-image/    # DALL-E image generation endpoint
│   │   └── motivation/        # Daily motivation quote endpoint
│   ├── create/                # Form page for user input
│   ├── plan/                  # Plan display page
│   ├── saved/                 # Saved plans management page
│   ├── layout.tsx              # Root layout
│   ├── page.tsx               # Landing page
│   └── globals.css            # Global styles
├── components/
│   ├── ui/                    # ShadCN UI components
│   ├── Navbar.tsx
│   ├── FormCard.tsx
│   ├── WorkoutSection.tsx
│   ├── DietSection.tsx
│   ├── TipsSection.tsx
│   ├── VoicePlayer.tsx
│   ├── ImageModal.tsx
│   ├── PDFExportButton.tsx
│   ├── SavePlanButton.tsx
│   └── ThemeToggle.tsx
├── lib/
│   ├── utils.ts               # Utility functions
│   └── storage.ts              # LocalStorage helpers
├── types/
│   └── index.ts               # TypeScript types
└── public/                    # Static assets
```

## API Routes

### `/api/generate-plan`
Generates a personalized fitness plan using OpenAI GPT-4.

**Request Body:**
```json
{
  "name": "John Doe",
  "age": 30,
  "gender": "male",
  "height": 175,
  "weight": 75,
  "fitnessGoal": "muscle_gain",
  "fitnessExperience": "intermediate",
  "workoutLocation": "gym",
  "dietaryPreferences": "omnivore",
  "medicalHistory": "optional",
  "stressLevel": "moderate",
  "lifestyleNotes": "optional"
}
```

### `/api/text-to-speech`
Converts text to speech using OpenAI's TTS models.

**Request Body:**
```json
{
  "text": "Your workout plan...",
  "type": "workout" | "diet" | "full"
}
```

### `/api/generate-image`
Generates images using DALL-E 3.

**Request Body:**
```json
{
  "prompt": "Professional fitness exercise: Squats"
}
```

### `/api/motivation`
Returns a daily motivational quote.

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes |
| `OPENAI_TTS_MODEL` | OpenAI TTS model (defaults to `gpt-4o-mini-tts`) | Optional |
| `OPENAI_TTS_VOICE` | OpenAI TTS voice (defaults to `alloy`) | Optional |

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## Usage

1. **Fill out the form**: Navigate to `/create` and provide your information
2. **Generate plan**: Submit the form to generate your personalized plan
3. **View plan**: Review your workout and diet plan on `/plan`
4. **Save plan**: Click "Save Plan" to store it for later
5. **View saved plans**: Navigate to `/saved` to see all your saved plans
6. **Listen**: Use the voice player to listen to your plan
7. **Visualize**: Click on exercises or meals to see AI-generated images
8. **Export**: Download your plan as PDF

## Features in Detail

### Workout Plan
- Daily structured routines
- Sets, reps, and rest times
- Exercise tips and variations
- Click to see exercise demonstrations

### Diet Plan
- Breakfast, lunch, dinner, and snacks
- Calorie targets
- Macro breakdown
- Click to see meal images

### Voice Features
- Listen to workout plans
- Listen to diet plans
- Full plan narration

### Image Generation
- Exercise demonstrations
- Meal visualizations
- High-quality AI-generated images

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own purposes.

## Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ using Next.js and AI

