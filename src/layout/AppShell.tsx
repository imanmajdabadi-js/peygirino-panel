import type { ReactNode } from 'react'
import { Toaster } from '../components/ui/Toaster'
import { Sidebar } from './Sidebar'

type AppShellProps = {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[#f5f7fb] text-[#101828]">
      <Sidebar />
      <Toaster />
      <main className="lg:pr-72">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
          {children}
        </div>
      </main>
    </div>
  )
}
