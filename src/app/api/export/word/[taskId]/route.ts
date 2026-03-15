import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { buildDocx } from '@/lib/export/docx';
import { safeFileName } from '@/lib/utils';

export async function GET(_: Request, { params }: { params: { taskId: string } }) {
  try {
    const task = await prisma.task.findUnique({ where: { id: params.taskId }, include: { speechTask: true, meetingTask: true } });
    if (!task) return NextResponse.json({ error: '任务不存在' }, { status: 404 });
    const sections = task.speechTask
      ? [{ heading: '提纲', content: task.speechTask.outline }, { heading: '完整母稿', content: task.speechTask.fullDraft }, { heading: '压缩稿', content: task.speechTask.shortDraft }]
      : [{ heading: '正式纪要', content: task.meetingTask?.formalMinutes || '' }, { heading: '领导摘要', content: task.meetingTask?.executiveSummary || '' }];

    const buf = await buildDocx(task.title, sections);
    return new NextResponse(buf, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition': `attachment; filename=${encodeURIComponent(safeFileName(task.title))}.docx`
      }
    });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
