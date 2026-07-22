// [LEVEL 0 - REFERENCE] Error Boundary
//
// Learning objective: Error Boundaries are the ONLY React pattern that still
// requires a class component. There is no hook equivalent yet.
// They catch JavaScript errors in the component tree below them.
//
// Vue equivalent: onErrorCaptured() in a parent component.

import { Component, type ReactNode, type ErrorInfo } from 'react'

type Props = { children: ReactNode; fallback?: ReactNode }
type State = { hasError: boolean; error: Error | null }

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="p-4 bg-red-50 border border-red-200 rounded">
            <h2 className="text-red-700 font-semibold">Something went wrong</h2>
            <p className="text-red-600 text-sm mt-1">{this.state.error?.message}</p>
          </div>
        )
      )
    }
    return this.props.children
  }
}
