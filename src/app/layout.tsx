import './globals.css';
import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <header className="border-b bg-white">
          <nav className="mx-auto flex max-w-6xl gap-4 px-4 py-3 text-sm">
            <Link href="/" className="font-semibold text-primary">Eric AI 办公中枢</Link>
            <Link href="/speech/new">讲话稿</Link>
            <Link href="/meeting/new">会议纪要</Link>
            <Link href="/tasks">历史任务</Link>
            <Link href="/materials">素材库</Link>
            <Link href="/settings/templates">模板设置</Link>
          </nav>
        </header>
        <main className="mx-auto max-w-6xl p-4">{children}</main>
      </body>
    </html>
  );
}
