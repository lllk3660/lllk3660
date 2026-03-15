import { describe, expect, it } from 'vitest';
import { speechSchema, meetingSchema } from '@/lib/validators/forms';

describe('任务创建流程校验', () => {
  it('讲话稿表单可通过校验', () => {
    const parsed = speechSchema.parse({
      title: '测试讲话稿', speechType: '汇报稿', scenario: '季度会', audience: '干部', duration: '2000字', tone: '正式严谨', requirements: [], bannedWords: '', sourceText: 'a'.repeat(30), notes: ''
    });
    expect(parsed.title).toBe('测试讲话稿');
  });

  it('会议纪要表单可通过校验', () => {
    const parsed = meetingSchema.parse({
      title: '测试会议纪要', meetingName: '工作会', meetingTime: '2026-01-01', location: '会议室', host: '张三', attendees: 'A,B', summaryType: '正式纪要', rawTranscript: 'b'.repeat(50), notes: ''
    });
    expect(parsed.meetingName).toBe('工作会');
  });
});
