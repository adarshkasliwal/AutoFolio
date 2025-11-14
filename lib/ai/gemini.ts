import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export interface PortfolioData {
  name: string;
  title: string;
  summary: string;
  skills: string[];
  experience: Array<{
    company: string;
    position: string;
    duration: string;
    description: string;
  }>;
  education: Array<{
    institution: string;
    degree: string;
    duration: string;
    description?: string;
  }>;
  projects: Array<{
    name: string;
    description: string;
    technologies?: string[];
    link?: string;
  }>;
  contactEmail?: string;
}

export async function generatePortfolioFromResume(
  resumeText: string
): Promise<PortfolioData> {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

  const prompt = `You are an expert career coach and portfolio builder. Analyze the following resume and extract structured information to create a professional portfolio.

Resume Content:
${resumeText}

Please provide a JSON response with the following structure (ensure valid JSON format):
{
  "name": "Full name of the person",
  "title": "Professional title or role (e.g., 'Full-Stack Developer', 'Product Manager')",
  "summary": "A compelling 2-3 sentence professional summary highlighting key strengths and career focus",
  "skills": ["Array of skills as individual strings"],
  "experience": [
    {
      "company": "Company name",
      "position": "Job title",
      "duration": "Date range (e.g., 'Jan 2020 - Present')",
      "description": "2-3 sentence description of responsibilities and achievements"
    }
  ],
  "education": [
    {
      "institution": "School/University name",
      "degree": "Degree name and major",
      "duration": "Date range",
      "description": "Optional additional details"
    }
  ],
  "projects": [
    {
      "name": "Project name",
      "description": "1-2 sentence description of the project and its impact",
      "technologies": ["Tech stack used"],
      "link": "Project URL if available, otherwise omit this field"
    }
  ],
  "contactEmail": "Email address if available, otherwise null"
}

Guidelines:
- Make the content concise, professional, and recruiter-friendly
- Focus on achievements and impact
- Use action verbs
- Keep descriptions clear and quantifiable when possible
- If any section is missing from the resume, include an empty array or minimal placeholder
- Return ONLY valid JSON, no additional text`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Failed to extract JSON from AI response');
    }

    const portfolioData = JSON.parse(jsonMatch[0]) as PortfolioData;

    return portfolioData;
  } catch (error) {
    console.error('Error generating portfolio:', error);
    throw new Error('Failed to generate portfolio from resume');
  }
}
