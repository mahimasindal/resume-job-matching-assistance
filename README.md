# Resume-Job Matching Assistance

A RAG (Retrieval-Augmented Generation) system built with NestJS and LangChain that compares resumes with job descriptions to provide match scores, missing skills analysis, and improvement suggestions.

## Features

- **Resume Analysis**: Parse PDF and TXT resume files
- **Job Description Processing**: Extract requirements and skills from job descriptions
- **AI-Powered Matching**: Use OpenAI GPT models for intelligent analysis
- **Comprehensive Reports**: Get match scores, missing skills, suggestions, and strengths
- **Multiple Input Methods**: Upload files or provide text directly
- **RESTful API**: Clean and well-documented endpoints

## Tech Stack

- **Backend**: NestJS (Node.js framework)
- **AI/LLM**: LangChain with OpenAI GPT models
- **File Processing**: PDF parsing with pdf-parse
- **Validation**: class-validator and class-transformer
- **TypeScript**: Full TypeScript support

## Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- OpenAI API key

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd resume-job-matching-assistance
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Edit `.env` file and add your OpenAI API key:
```
OPENAI_API_KEY=your_actual_openai_api_key_here
```

## Running the Application

### Development Mode
```bash
npm run start:dev
```

### Production Mode
```bash
npm run build
npm run start:prod
```

The application will be available at `http://localhost:3000`

## API Endpoints

### 1. Analyze Resume Match (Text Input)
**POST** `/matching/analyze`

```json
{
  "jobDescription": "Software Engineer position requiring React, Node.js, and 3+ years experience...",
  "resumeContent": "John Doe - Software Engineer with 5 years experience in React, Node.js..."
}
```

### 2. Upload Resume File
**POST** `/matching/upload-resume`

- **Content-Type**: `multipart/form-data`
- **Fields**:
  - `file`: PDF or TXT resume file
  - `description`: Job description text

### 3. Analyze Text Resume
**POST** `/matching/analyze-text`

```json
{
  "jobDescription": "Job description here...",
  "resumeText": "Resume text content here..."
}
```

### 4. Extract Skills from Resume
**GET** `/matching/extract-skills?resumeText=...`

### 5. Extract Job Requirements
**GET** `/matching/extract-requirements?jobDescription=...`

### 6. Detailed Analysis
**POST** `/matching/detailed-analysis`

Returns comprehensive analysis including:
- Resume skills
- Job requirements
- Matching result with score and suggestions

## Response Format

```json
{
  "matchScore": 85,
  "analysis": "Strong technical match with excellent experience in required technologies...",
  "missingSkills": "Docker, Kubernetes, AWS",
  "suggestions": "Consider gaining experience with containerization technologies...",
  "strengths": "Strong React and Node.js experience, excellent problem-solving skills..."
}
```

## Project Structure

```
src/
├── common/
│   ├── dto/           # Data Transfer Objects
│   └── interfaces/    # TypeScript interfaces
├── modules/
│   ├── matching/      # Main matching logic and controller
│   ├── file-parser/   # File parsing utilities
│   └── llm/          # LangChain and LLM integration
├── app.module.ts     # Main application module
└── main.ts          # Application entry point
```

## Configuration

The application uses environment variables for configuration:

- `OPENAI_API_KEY`: Your OpenAI API key
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment (development/production)
- `MAX_FILE_SIZE`: Maximum file upload size
- `UPLOAD_PATH`: Directory for uploaded files

## Development

### Available Scripts

- `npm run start:dev`: Start in development mode with hot reload
- `npm run build`: Build the application
- `npm run start:prod`: Start in production mode
- `npm run lint`: Run ESLint
- `npm run test`: Run tests

### Adding New Features

1. Create new modules in `src/modules/`
2. Add DTOs in `src/common/dto/`
3. Define interfaces in `src/common/interfaces/`
4. Update the main app module to include new modules

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.
