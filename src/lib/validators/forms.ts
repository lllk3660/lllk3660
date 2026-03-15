import { z } from 'zod';

export const speechSchema = z.object({
  title: z.string().min(2),
  speechType: z.string().min(1),
  scenario: z.string().min(1),
  audience: z.string().min(1),
  duration: z.string().min(1),
  tone: z.string().min(1),
  requirements: z.array(z.string()).default([]),
  bannedWords: z.string().default(''),
  sourceText: z.string().min(20),
  notes: z.string().default('')
});

export const meetingSchema = z.object({
  title: z.string().min(2),
  meetingName: z.string().min(2),
  meetingTime: z.string().min(1),
  location: z.string().min(1),
  host: z.string().min(1),
  attendees: z.string().min(1),
  summaryType: z.string().min(1),
  rawTranscript: z.string().min(20),
  notes: z.string().default('')
});
