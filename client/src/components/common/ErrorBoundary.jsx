import { Component } from 'react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import Button from './Button.jsx'
import Deep from './Deep.jsx'
import { Container } from './Section.jsx'

function Problem() {
  const t = usePortfolio().content.copy.problem
  return (
    <Deep>
      <Container className="flex min-h-[70vh] flex-col items-start justify-center py-20">
        <h1 className="heading text-h1">{t.title}</h1>
        <p className="mt-5 max-w-md text-lead">{t.text}</p>
        <Button variant="accent" size="lg" className="mt-9" onClick={() => window.location.reload()}>{t.action}</Button>
      </Container>
    </Deep>
  )
}

// Keeps the menu and footer when a page fails, instead of leaving the screen blank.
export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? <Problem /> : this.props.children
  }
}
