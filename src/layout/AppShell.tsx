import type { ReactNode } from 'react'
import { Toaster } from '../components/ui/Toaster'
import { Sidebar } from './Sidebar'

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen text-slate-900">
      <Sidebar />
      <Toaster />
      <main className="lg:pr-72">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </div>
      </main>
    </div>
  )
}
