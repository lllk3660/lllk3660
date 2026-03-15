import Link from 'next/link';
import { prisma } from '@/lib/db/prisma';
import { Card } from '@/components/ui';

export default async function TasksPage({ searchParams }: { searchParams: { type?: string } }) {
  const where = searchParams.type ? { type: searchParams.type as any } : {};
  const tasks = await prisma.task.findMany({ where, orderBy: { createdAt: 'desc' } });
  return <Card title="历史任务">
    <div className="mb-2 flex gap-3 text-sm"><Link href="/tasks">全部</Link><Link href="/tasks?type=speech">speech</Link><Link href="/tasks?type=meeting">meeting</Link><Link href="/tasks?type=todo">todo</Link></div>
    {tasks.length===0 ? <p>暂无数据</p> : <ul className="space-y-2">{tasks.map(t=><li key={t.id}><Link className="underline" href={`/${t.type}/${t.id}`}>{t.title}</Link></li>)}</ul>}
  </Card>;
}
