'use client';
export default function Error({ error }: { error: Error }) { return <p className="rounded border border-red-300 bg-red-50 p-3 text-red-700">请求失败：{error.message}</p>; }
