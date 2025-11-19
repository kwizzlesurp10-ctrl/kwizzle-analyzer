import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatReputation(rep: number): string {
  if (rep >= 1000000) return `${(rep / 1000000).toFixed(1)}M`
  if (rep >= 1000) return `${(rep / 1000).toFixed(1)}K`
  return rep.toString()
}

export function generateReferralLink(code: string): string {
  return `${window.location.origin}/join?ref=${code}`
}

