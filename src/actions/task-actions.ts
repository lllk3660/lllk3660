'use server';

import { TaskType } from '@prisma/client';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db/prisma';
import { meetingSchema, speechSchema } from '@/lib/validators/forms';
import { generateMeetingMinutes, generateSpeech, generateTodoItems } from '@/lib/ai/service';

export async function createSpeechTask(_: unknown, formData: FormData) {
  try {
    const parsed = speechSchema.parse({
      title: formData.get('title'),
      speechType: formData.get('speechType'),
      scenario: formData.get('scenario'),
      audience: formData.get('audience'),
      duration: formData.get('duration'),
      tone: formData.get('tone'),
      requirements: formData.getAll('requirements'),
      bannedWords: formData.get('bannedWords'),
      sourceText: formData.get('sourceText'),
      notes: formData.get('notes')
    });

    const ai = await generateSpeech(parsed);
    const created = await prisma.task.create({
      data: {
        type: TaskType.speech,
        title: parsed.title,
        speechTask: {
          create: {
            speechType: parsed.speechType,
            scenario: parsed.scenario,
            audience: parsed.audience,
            duration: parsed.duration,
            tone: parsed.tone,
            requirementsJson: JSON.stringify(parsed.requirements),
            bannedWords: parsed.bannedWords,
            sourceText: parsed.sourceText,
            notes: parsed.notes,
            titlesJson: JSON.stringify(ai.titles),
            outline: ai.outline,
            fullDraft: ai.fullDraft,
            shortDraft: ai.shortDraft,
            quotesJson: JSON.stringify(ai.quotes)
          }
        }
      }
    });
    redirect(`/speech/${created.id}`);
  } catch (e) {
    return { error: `创建讲话稿任务失败：${String(e)}` };
  }
}

export async function createMeetingTask(_: unknown, formData: FormData) {
  try {
    const parsed = meetingSchema.parse({
      title: formData.get('title'),
      meetingName: formData.get('meetingName'),
      meetingTime: formData.get('meetingTime'),
      location: formData.get('location'),
      host: formData.get('host'),
      attendees: formData.get('attendees'),
      summaryType: formData.get('summaryType'),
      rawTranscript: formData.get('rawTranscript'),
      notes: formData.get('notes')
    });
    const ai = await generateMeetingMinutes(parsed);
    const created = await prisma.task.create({
      data: {
        type: TaskType.meeting,
        title: parsed.title,
        meetingTask: {
          create: {
            meetingName: parsed.meetingName,
            meetingTime: parsed.meetingTime,
            location: parsed.location,
            host: parsed.host,
            attendees: parsed.attendees,
            summaryType: parsed.summaryType,
            rawTranscript: parsed.rawTranscript,
            notes: parsed.notes,
            formalMinutes: ai.formalMinutes,
            executiveSummary: ai.executiveSummary,
            decisionsJson: JSON.stringify(ai.decisions)
          }
        }
      }
    });
    redirect(`/meeting/${created.id}`);
  } catch (e) {
    return { error: `创建会议纪要失败：${String(e)}` };
  }
}

export async function createTodoFromMeeting(meetingTaskId: string) {
  const meeting = await prisma.task.findUnique({ where: { id: meetingTaskId }, include: { meetingTask: true } });
  if (!meeting?.meetingTask) throw new Error('会议任务不存在');
  const items = await generateTodoItems({
    formalMinutes: meeting.meetingTask.formalMinutes,
    decisions: meeting.meetingTask.decisionsJson
  });

  const task = await prisma.task.create({
    data: {
      type: TaskType.todo,
      title: `${meeting.title}-督办`,
      todoTask: { create: { sourceMeetingId: meetingTaskId, itemsJson: JSON.stringify(items) } }
    }
  });
  revalidatePath('/tasks');
  return task.id;
}

export async function saveMaterial(formData: FormData) {
  await prisma.material.create({
    data: {
      title: String(formData.get('title') || '未命名素材'),
      type: String(formData.get('type') || 'text'),
      tags: String(formData.get('tags') || ''),
      content: String(formData.get('content') || ''),
      sourceTaskType: String(formData.get('sourceTaskType') || ''),
      sourceTaskId: String(formData.get('sourceTaskId') || '')
    }
  });
  revalidatePath('/materials');
}

export async function updateTemplate(formData: FormData) {
  const id = String(formData.get('id'));
  await prisma.template.update({
    where: { id },
    data: {
      name: String(formData.get('name')),
      systemPrompt: String(formData.get('systemPrompt')),
      userPromptTemplate: String(formData.get('userPromptTemplate'))
    }
  });
  revalidatePath('/settings/templates');
}
