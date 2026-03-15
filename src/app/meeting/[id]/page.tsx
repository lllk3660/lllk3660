import { notFound, redirect } from 'next/navigation';
import { Card } from '@/components/ui';
import { prisma } from '@/lib/db/prisma';
import { createTodoFromMeeting } from '@/actions/task-actions';

export default async function MeetingDetail({ params }: { params: { id: string } }) {
  const task = await prisma.task.findUnique({ where: { id: params.id }, include: { meetingTask: true } });
  if (!task?.meetingTask) return notFound();
  const m = task.meetingTask;
  const decisions = JSON.parse(m.decisionsJson) as Array<{ topic: string; decision: string }>;

  async function createTodoAction() {
    'use server';
    const id = await createTodoFromMeeting(task.id);
    redirect(`/todo/${id}`);
  }

  return <div className="space-y-3">
    <Card title="正式纪要"><pre className="whitespace-pre-wrap">{m.formalMinutes}</pre></Card>
    <Card title="领导摘要"><pre className="whitespace-pre-wrap">{m.executiveSummary}</pre></Card>
    <Card title="议定事项"><ul>{decisions.map((d, i) => <li key={i}>{d.topic}：{d.decision}</li>)}</ul></Card>
    <div className="flex gap-2">
      <a href={`/api/export/word/${task.id}?kind=meeting`} className="rounded bg-primary px-3 py-2 text-white">导出 Word</a>
      <form action={createTodoAction}><button className="rounded border px-3 py-2">一键生成督办表</button></form>
    </div>
  </div>;
}
