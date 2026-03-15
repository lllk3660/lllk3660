import { prisma } from '@/lib/db/prisma';
import { updateTemplate } from '@/actions/task-actions';
import { Card } from '@/components/ui';

export default async function TemplatePage() {
  const list = await prisma.template.findMany({ orderBy: { createdAt: 'asc' } });
  return <div className="space-y-4">{list.map(t => <Card key={t.id} title={t.name}>
    <form action={updateTemplate} className="space-y-2">
      <input type="hidden" name="id" value={t.id} />
      <input name="name" defaultValue={t.name} className="w-full rounded border p-2" />
      <textarea name="systemPrompt" defaultValue={t.systemPrompt} className="w-full rounded border p-2" />
      <textarea name="userPromptTemplate" defaultValue={t.userPromptTemplate} className="w-full rounded border p-2" />
      <button className="rounded bg-primary px-3 py-1 text-white">保存</button>
    </form>
  </Card>)}</div>;
}
