import Link from 'next/link';
import { prisma } from '@/lib/db/prisma';
import { Card } from '@/components/ui';

export default async function HomePage() {
  const recent = await prisma.task.findMany({ orderBy: { createdAt: 'desc' }, take: 6 });
  return (
    <div className="space-y-4">
      <Card title="系统简介">
        <p>面向办公室高频任务的 AI 生产系统，覆盖讲话稿、会议纪要与督办表。</p>
      </Card>
      <div className="grid gap-4 md:grid-cols-3">
        {[
          ['写讲话稿', '/speech/new'],
          ['做会议纪要', '/meeting/new'],
          ['转督办表', '/tasks?type=todo']
        ].map(([name, href]) => (
          <Card key={name} title={name}><Link className="text-primary underline" href={href}>立即进入</Link></Card>
        ))}
      </div>
      <Card title="最近任务">
        {recent.length === 0 ? <p className="text-sm text-slate-500">暂无任务，先创建一个。</p> : (
          <ul className="space-y-2 text-sm">
            {recent.map((item) => <li key={item.id}><Link className="underline" href={`/${item.type}/${item.id}`}>{item.title}</Link></li>)}
          </ul>
        )}
      </Card>
    </div>
  );
}
