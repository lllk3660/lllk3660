import { prisma } from '@/lib/db/prisma';
import { Card } from '@/components/ui';

export default async function MaterialsPage({ searchParams }: { searchParams: { q?: string; type?: string } }) {
  const mats = await prisma.material.findMany({
    where: {
      type: searchParams.type || undefined,
      OR: searchParams.q ? [{ title: { contains: searchParams.q } }, { content: { contains: searchParams.q } }] : undefined
    },
    orderBy: { createdAt: 'desc' }
  });
  return <Card title="素材库">
    <form className="mb-4 flex gap-2"><input name="q" placeholder="关键词" className="rounded border p-2" /><input name="type" placeholder="类型" className="rounded border p-2" /><button className="rounded bg-primary px-3 text-white">搜索</button></form>
    {mats.length===0 ? <p>暂无素材</p> : <ul className="space-y-2">{mats.map(m => <li key={m.id}><b>{m.title}</b><p className="text-sm text-slate-600">{m.content.slice(0,120)}</p></li>)}</ul>}
  </Card>;
}
