import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function safeFileName(name: string) {
  return name.replace(/[\\/:*?"<>|]/g, '_').slice(0, 60);
}
