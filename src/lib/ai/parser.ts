export function extractJsonObject(text: string) {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) throw new Error('未找到 JSON 对象');
  return JSON.parse(match[0]);
}

export function normalizeTodoItems(input: unknown) {
  if (!input || typeof input !== 'object') return [];
  const arr = (input as { items?: unknown[] }).items ?? [];
  return arr
    .filter(Boolean)
    .map((item) => {
      const row = item as Record<string, unknown>;
      return {
        title: String(row.title ?? '未命名事项'),
        content: String(row.content ?? ''),
        owner: String(row.owner ?? '待定'),
        collaborators: String(row.collaborators ?? ''),
        deadline: String(row.deadline ?? '待定'),
        status: String(row.status ?? '未开始'),
        remark: String(row.remark ?? '')
      };
    });
}
