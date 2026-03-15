import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const templates = [
    {
      name: '默认讲话稿模板',
      type: 'speech',
      isDefault: true,
      systemPrompt:
        '你是顶级中文公文与讲话稿专家，熟悉银行、政府、办公室风格，强调结构感、标题感、朗读感，避免空泛套话。',
      userPromptTemplate: '请根据输入信息生成讲话稿 JSON。'
    },
    {
      name: '默认会议纪要模板',
      type: 'meeting',
      isDefault: true,
      systemPrompt:
        '你是办公室纪要整理专家，擅长从口语记录提炼正式纪要，区分背景、讨论过程、议定事项。',
      userPromptTemplate: '请根据会议信息生成纪要 JSON。'
    },
    {
      name: '默认督办模板',
      type: 'todo',
      isDefault: true,
      systemPrompt:
        '你是办公室督办专员，擅长抽取谁来干、干什么、何时完成，输出字段化、可执行、简洁明确。',
      userPromptTemplate: '请根据纪要内容生成督办事项 JSON。'
    }
  ];

  for (const tpl of templates) {
    await prisma.template.upsert({
      where: { id: `${tpl.type}-default` },
      create: { id: `${tpl.type}-default`, ...tpl },
      update: tpl
    });
  }
}

main().finally(() => prisma.$disconnect());
