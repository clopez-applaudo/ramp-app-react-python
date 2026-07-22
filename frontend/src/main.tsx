// [LEVEL 0 - REFERENCE] App entry point
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import App from './App'
import { AuthProvider } from './context/AuthContext'
import './index.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000, // 30 seconds — how long before data is considered stale
    },
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/*
      Provider order matters:
      - QueryClientProvider must wrap everything that uses TanStack Query
      - AuthProvider must wrap the Router so routes can access auth state
    */}
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <App />
      </AuthProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </StrictMode>
)
