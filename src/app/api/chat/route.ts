import { NextRequest, NextResponse } from 'next/server';
import { Configuration, OpenAIApi } from 'openai';

const configuration = new Configuration({
  apiKey: 'ollama',
  baseURL: process.env.OLLAMA_URL || 'http://localhost:11434/v1',
});

const openai = new OpenAIApi(configuration);

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    const response = await openai.createCompletion({
      model: process.env.OLLAMA_MODEL || 'llama3.1:70b',
      prompt,
      max_tokens: 150,
    });
    return NextResponse.json(response.data);
  } catch (error) {
    return NextResponse.error();
  }
}