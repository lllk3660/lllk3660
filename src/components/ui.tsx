import { ReactNode } from 'react';

export function Card({ title, children }: { title?: string; children: ReactNode }) {
  return <div className="rounded-lg border bg-white p-5 shadow-sm">{title && <h2 className="mb-3 text-lg font-semibold">{title}</h2>}{children}</div>;
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`w-full rounded-md border p-2 text-sm ${props.className ?? ''}`} />;
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`w-full rounded-md border p-2 text-sm ${props.className ?? ''}`} />;
}

export function Button(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button {...props} className={`rounded-md bg-primary px-4 py-2 text-sm text-white disabled:opacity-50 ${props.className ?? ''}`} />;
}
