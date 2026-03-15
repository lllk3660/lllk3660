import { prisma } from '@/lib/db/prisma';
import { notFound } from 'next/navigation';
import { Card } from '@/components/ui';
import { saveMaterial } from '@/actions/task-actions';

export default async function SpeechDetail({ params }: { params: { id: string } }) {
  const task = await prisma.task.findUnique({ where: { id: params.id }, include: { speechTask: true } });
  if (!task?.speechTask) return notFound();
  const s = task.speechTask;
  const titles = JSON.parse(s.titlesJson) as string[];
  const quotes = JSON.parse(s.quotesJson) as string[];
  return <div className="space-y-3">
    <Card title={task.title}><p>类型：{s.speechType}｜场景：{s.scenario}</p></Card>
    <Card title="标题备选"><ul>{titles.map(t => <li key={t}>{t}</li>)}</ul></Card>
    <Card title="提纲"><pre className="whitespace-pre-wrap">{s.outline}</pre></Card>
    <Card title="完整母稿"><pre className="whitespace-pre-wrap">{s.fullDraft}</pre></Card>
    <Card title="压缩稿"><pre className="whitespace-pre-wrap">{s.shortDraft}</pre></Card>
    <Card title="金句"><ul>{quotes.map(q=><li key={q}>{q}</li>)}</ul></Card>
    <div className="flex gap-2">
      <a href={`/api/export/word/${task.id}?kind=speech`} className="rounded bg-primary px-3 py-2 text-white">导出 Word</a>
      <form action={saveMaterial}><input type="hidden" name="title" value={task.title}/><input type="hidden" name="type" value="speech"/><input type="hidden" name="content" value={s.fullDraft}/><input type="hidden" name="sourceTaskType" value="speech"/><input type="hidden" name="sourceTaskId" value={task.id}/><button className="rounded border px-3 py-2">保存为素材</button></form>
    </div>
  </div>;
}
