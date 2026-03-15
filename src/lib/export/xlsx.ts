import ExcelJS from 'exceljs';
import { TodoItem } from '@/types';

export async function buildTodoXlsx(items: TodoItem[]) {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet('督办表');
  ws.columns = [
    { header: '序号', key: 'idx', width: 8 },
    { header: '事项标题', key: 'title', width: 22 },
    { header: '事项内容', key: 'content', width: 30 },
    { header: '责任部门', key: 'owner', width: 14 },
    { header: '配合部门', key: 'collaborators', width: 14 },
    { header: '完成时限', key: 'deadline', width: 14 },
    { header: '当前状态', key: 'status', width: 12 },
    { header: '备注', key: 'remark', width: 18 }
  ];
  ws.getRow(1).font = { bold: true };
  items.forEach((item, i) => ws.addRow({ idx: i + 1, ...item }));
  return wb.xlsx.writeBuffer();
}
