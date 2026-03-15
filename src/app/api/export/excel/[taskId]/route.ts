import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { buildTodoXlsx } from '@/lib/export/xlsx';
import { safeFileName } from '@/lib/utils';

export async function GET(_: Request, { params }: { params: { taskId: string } }) {
  try {
    const task = await prisma.task.findUnique({ where: { id: params.taskId }, include: { todoTask: true } });
    if (!task?.todoTask) return NextResponse.json({ error: '督办任务不存在' }, { status: 404 });
    const items = JSON.parse(task.todoTask.itemsJson);
    const buf = await buildTodoXlsx(items);
    return new NextResponse(buf as Buffer, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename=${encodeURIComponent(safeFileName(task.title))}.xlsx`
      }
    });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
