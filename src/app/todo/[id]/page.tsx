import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db/prisma';
import { Card } from '@/components/ui';

export default async function TodoPage({ params }: { params: { id: string } }) {
  const task = await prisma.task.findUnique({ where: { id: params.id }, include: { todoTask: true } });
  if (!task?.todoTask) return notFound();
  const items = JSON.parse(task.todoTask.itemsJson) as any[];
  return <Card title="督办事项引擎">
    <table className="w-full text-sm"><thead><tr className="border-b text-left"><th>序号</th><th>事项内容</th><th>责任部门</th><th>配合部门</th><th>完成时限</th><th>状态</th><th>备注</th></tr></thead>
      <tbody>{items.map((it, i)=><tr key={i} className="border-b"><td>{i+1}</td><td>{it.content || it.title}</td><td>{it.owner}</td><td>{it.collaborators}</td><td>{it.deadline}</td><td>{it.status}</td><td>{it.remark}</td></tr>)}</tbody></table>
    <a href={`/api/export/excel/${task.id}`} className="mt-3 inline-block rounded bg-primary px-3 py-2 text-white">导出 Excel</a>
  </Card>;
}
