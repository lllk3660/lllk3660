import OpenAI from 'openai';
import { prisma } from '@/lib/db/prisma';
import { extractJsonObject, normalizeTodoItems } from './parser';
import { MeetingOutput, SpeechOutput, TodoItem } from '@/types';

const model = process.env.OPENAI_MODEL || 'gpt-5.4';

function getClient() {
  if (!process.env.OPENAI_API_KEY) throw new Error('OPENAI_API_KEY 未配置');
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, timeout: 25_000 });
}

async function callJson(systemPrompt: string, userContent: string, retries = 2) {
  const client = getClient();
  let lastError: unknown;
  for (let i = 0; i <= retries; i++) {
    try {
      const res = await client.chat.completions.create({
        model,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userContent }
        ]
      });
      const content = res.choices[0]?.message?.content ?? '{}';
      return extractJsonObject(content);
    } catch (e) {
      lastError = e;
      await new Promise((r) => setTimeout(r, 600 * (i + 1)));
    }
  }
  throw new Error(`AI 调用失败: ${String(lastError)}`);
}

async function getTemplate(type: string, fallback: string) {
  const tpl = await prisma.template.findFirst({ where: { type, isDefault: true } });
  return tpl?.systemPrompt ?? fallback;
}

export async function generateSpeech(input: Record<string, unknown>): Promise<SpeechOutput> {
  const prompt = await getTemplate('speech', '你是中文公文写作专家');
  const json = await callJson(prompt, `生成中文讲话稿JSON，不要Markdown。输入：${JSON.stringify(input)}`);
  return {
    titles: Array.isArray(json.titles) ? json.titles.map(String).slice(0, 5) : [],
    outline: String(json.outline ?? ''),
    fullDraft: String(json.fullDraft ?? ''),
    shortDraft: String(json.shortDraft ?? ''),
    quotes: Array.isArray(json.quotes) ? json.quotes.map(String).slice(0, 8) : []
  };
}

export async function generateMeetingMinutes(input: Record<string, unknown>): Promise<MeetingOutput> {
  const prompt = await getTemplate('meeting', '你是纪要整理专家');
  const json = await callJson(prompt, `生成会议纪要JSON。输入：${JSON.stringify(input)}`);
  return {
    formalMinutes: String(json.formalMinutes ?? ''),
    executiveSummary: String(json.executiveSummary ?? ''),
    decisions: Array.isArray(json.decisions)
      ? json.decisions.map((v: any) => ({ topic: String(v.topic ?? ''), decision: String(v.decision ?? '') }))
      : []
  };
}

export async function generateTodoItems(input: Record<string, unknown>): Promise<TodoItem[]> {
  const prompt = await getTemplate('todo', '你是督办事项提取专家');
  const json = await callJson(prompt, `从纪要提取督办事项JSON。输入：${JSON.stringify(input)}`);
  return normalizeTodoItems(json);
}
