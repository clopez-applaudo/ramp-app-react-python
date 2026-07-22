// [LEVEL 0 - REFERENCE] Custom RTL render wrapper
//
// Learning objective: Instead of wrapping every test with QueryClientProvider +
// MemoryRouter + AuthProvider manually, this utility provides a pre-configured
// render function that all tests can use.
//
// Usage:
//   import { renderWithProviders } from '../../test-utils'
//   renderWithProviders(<MyComponent />)
//   renderWithProviders(<MyComponent />, { route: '/projects/123' })

import { type ReactElement } from 'react'
import { render, type RenderOptions } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'

type Options = RenderOptions & {
  route?: string
}

export function renderWithProviders(ui: ReactElement, options: Options = {}) {
  const { route = '/', ...renderOptions } = options

  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  })

  function Wrapper({ children }: { children: ReactElement }) {
    return (
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={[route]}>
          <AuthProvider>{children}</AuthProvider>
        </MemoryRouter>
      </QueryClientProvider>
    )
  }

  return render(ui, { wrapper: Wrapper as never, ...renderOptions })
}
