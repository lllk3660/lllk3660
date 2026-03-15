# Eric AI 办公中枢 V1.0

面向办公室高频任务的本地 AI 生产系统，提供讲话稿生成、会议纪要整理、督办表提取、素材沉淀与模板管理。

## 功能清单
- 讲话稿工厂：生成标题、提纲、完整稿、压缩稿、金句。
- 会议纪要中心：生成正式纪要、领导摘要、议定事项。
- 督办事项引擎：从会议纪要提取结构化事项并导出 Excel。
- 历史任务管理：按 speech/meeting/todo 筛选。
- 素材库：检索、筛选、查看素材。
- 模板设置：维护三类默认提示词模板。
- 导出能力：讲话稿/纪要导出 Word，督办表导出 Excel。

## 技术栈
- Next.js 14（App Router）+ TypeScript + Tailwind CSS
- Prisma + SQLite
- OpenAI Node SDK
- zod 表单校验
- docx / exceljs 导出
- Vitest 测试

## 本地运行
```bash
pnpm install
cp .env.example .env
pnpm prisma:generate
pnpm prisma:migrate
pnpm prisma:seed
pnpm dev
```

## 环境变量
见 `.env.example`：
- `DATABASE_URL`：SQLite 地址
- `OPENAI_API_KEY`：OpenAI Key（必填）
- `OPENAI_MODEL`：可配置模型名
- `APP_NAME`：应用名称

## Prisma 初始化
1. 执行 `pnpm prisma:migrate`
2. 执行 `pnpm prisma:seed` 写入默认模板

## 默认页面
- `/` 首页
- `/speech/new` 新建讲话稿
- `/speech/[id]` 讲话稿结果
- `/meeting/new` 新建会议纪要
- `/meeting/[id]` 会议纪要结果
- `/todo/[id]` 督办表
- `/tasks` 历史任务
- `/materials` 素材库
- `/settings/templates` 模板设置

## 后续扩展建议
- 增加品牌策划工坊、PPT 母稿拆解器
- 引入多租户、权限管理
- 增加 RAG 素材知识库
- 增加模板版本与审批流

## 常见问题排查
- **OPENAI_API_KEY 未配置**：提交任务会报错，请补全 `.env`。
- **AI 返回非标准 JSON**：系统已做提取兜底，仍失败时可重试。
- **导出失败**：检查任务是否存在对应内容。
- **数据库错误**：删除 `prisma/dev.db` 后重新迁移。

## Docker（预留）
当前以本地开发为主，可在后续添加 `Dockerfile` + `docker-compose.yml`。
