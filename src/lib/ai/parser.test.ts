import { describe, expect, it } from 'vitest';
import { extractJsonObject, normalizeTodoItems } from './parser';

describe('extractJsonObject', () => {
  it('解析被包裹的 JSON', () => {
    const data = extractJsonObject('结果如下：{"a":1,"b":"x"}');
    expect(data.a).toBe(1);
  });
});

describe('normalizeTodoItems', () => {
  it('标准化字段并给默认值', () => {
    const rows = normalizeTodoItems({ items: [{ title: '事项', content: '内容' }] });
    expect(rows[0].owner).toBe('待定');
    expect(rows[0].status).toBe('未开始');
  });
});
