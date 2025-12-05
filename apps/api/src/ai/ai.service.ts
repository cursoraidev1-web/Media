import { Injectable, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class AiService {
  private readonly apiKey: string;
  private readonly apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

  constructor(
    private configService: ConfigService,
    private prisma: PrismaService,
  ) {
    this.apiKey = this.configService.get<string>('GEMINI_API_KEY');
  }

  private async callGemini(prompt: string): Promise<string> {
    if (!this.apiKey) {
      throw new BadRequestException('Gemini API key not configured');
    }

    try {
      const response = await axios.post(
        `${this.apiUrl}?key=${this.apiKey}`,
        {
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        },
        {
          headers: { 'Content-Type': 'application/json' },
        }
      );

      const text = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) {
        throw new Error('Invalid response from Gemini API');
      }

      return text;
    } catch (error) {
      console.error('Gemini API error:', error.response?.data || error.message);
      throw new BadRequestException('Failed to call Gemini API');
    }
  }

  private async logRequest(
    userId: string | undefined,
    action: string,
    prompt: string,
    response: string,
    success: boolean,
  ) {
    await this.prisma.aIRequest.create({
      data: {
        userId,
        action,
        rawPrompt: prompt,
        rawResponse: response,
        success,
      },
    });
  }

  async suggestTitles(body: string, userId?: string) {
    const prompt = `You are a Nigerian news editor. Based on this article body, suggest 7 concise, engaging news headlines suitable for a Nigerian news site like Punch or Premium Times. Return only the headlines, one per line, numbered 1-7.

Article:
${body.substring(0, 2000)}`;

    try {
      const response = await this.callGemini(prompt);
      await this.logRequest(userId, 'TITLE_SUGGESTION', prompt, response, true);

      const titles = response
        .split('\n')
        .filter((line) => line.trim())
        .map((line) => line.replace(/^\d+\.\s*/, '').trim())
        .filter((line) => line.length > 0)
        .slice(0, 7);

      return { titles };
    } catch (error) {
      await this.logRequest(userId, 'TITLE_SUGGESTION', prompt, '', false);
      throw error;
    }
  }

  async summarize(body: string, maxWords: number = 50, userId?: string) {
    const prompt = `Summarize the following Nigerian news article in ${maxWords} words or less. Be concise and capture the key points.

Article:
${body.substring(0, 3000)}`;

    try {
      const response = await this.callGemini(prompt);
      await this.logRequest(userId, 'SUMMARIZE', prompt, response, true);

      return { summary: response.trim() };
    } catch (error) {
      await this.logRequest(userId, 'SUMMARIZE', prompt, '', false);
      throw error;
    }
  }

  async generateSeo(body: string, userId?: string) {
    const prompt = `Based on this Nigerian news article, generate:
1. An SEO-optimized title (60 characters max)
2. An SEO meta description (155 characters max)
3. 5-7 relevant keywords

Return in this format:
TITLE: [title]
DESCRIPTION: [description]
KEYWORDS: [keyword1, keyword2, ...]

Article:
${body.substring(0, 2000)}`;

    try {
      const response = await this.callGemini(prompt);
      await this.logRequest(userId, 'GENERATE_SEO', prompt, response, true);

      const lines = response.split('\n').filter((line) => line.trim());
      const titleLine = lines.find((line) => line.startsWith('TITLE:'));
      const descLine = lines.find((line) => line.startsWith('DESCRIPTION:'));
      const keywordsLine = lines.find((line) => line.startsWith('KEYWORDS:'));

      const seoTitle = titleLine ? titleLine.replace('TITLE:', '').trim() : '';
      const seoDescription = descLine ? descLine.replace('DESCRIPTION:', '').trim() : '';
      const keywordsText = keywordsLine ? keywordsLine.replace('KEYWORDS:', '').trim() : '';
      const keywords = keywordsText
        .split(',')
        .map((k) => k.trim())
        .filter((k) => k.length > 0);

      return { seoTitle, seoDescription, keywords };
    } catch (error) {
      await this.logRequest(userId, 'GENERATE_SEO', prompt, '', false);
      throw error;
    }
  }

  async suggestTags(body: string, userId?: string) {
    const prompt = `Based on this Nigerian news article, suggest 5-8 relevant tags/topics. Return only the tags, one per line.

Article:
${body.substring(0, 2000)}`;

    try {
      const response = await this.callGemini(prompt);
      await this.logRequest(userId, 'SUGGEST_TAGS', prompt, response, true);

      const tags = response
        .split('\n')
        .filter((line) => line.trim())
        .map((line) => line.replace(/^[-*•]\s*/, '').trim())
        .filter((line) => line.length > 0)
        .slice(0, 8);

      return { tags };
    } catch (error) {
      await this.logRequest(userId, 'SUGGEST_TAGS', prompt, '', false);
      throw error;
    }
  }

  async rewrite(body: string, tone: string = 'clearer', userId?: string) {
    const toneInstructions = {
      shorter: 'Make it more concise and shorter while keeping the key information.',
      clearer: 'Make it clearer and easier to understand for a general audience.',
      more_formal: 'Make it more formal and professional in tone.',
    };

    const instruction = toneInstructions[tone] || toneInstructions['clearer'];

    const prompt = `Rewrite the following Nigerian news article. ${instruction}

Original article:
${body.substring(0, 3000)}`;

    try {
      const response = await this.callGemini(prompt);
      await this.logRequest(userId, 'REWRITE', prompt, response, true);

      return { rewritten: response.trim() };
    } catch (error) {
      await this.logRequest(userId, 'REWRITE', prompt, '', false);
      throw error;
    }
  }
}
