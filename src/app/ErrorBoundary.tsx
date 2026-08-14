import { Component, type ErrorInfo, type ReactNode } from 'react';

interface State {
  hasError: boolean;
  message: string;
}

/**
 * Vangnet: één kapotte component mag nooit de hele game onbruikbaar
 * maken voor een kind. We tonen een vriendelijk scherm met een
 * herstartknop in plaats van een wit scherm.
 */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: unknown): State {
    return {
      hasError: true,
      message: error instanceof Error ? error.message : 'Onbekende fout',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Mats Wereldreiziger - onverwachte fout:', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="screen">
        <div className="screen__body stack center" style={{ maxWidth: 520, margin: 'auto' }}>
          <div style={{ fontSize: '3rem' }} aria-hidden="true">
            🧭
          </div>
          <h1>Oeps, Mats is de weg kwijt</h1>
          <p>Er ging iets mis. Je voortgang is bewaard.</p>
          <button
            type="button"
            className="btn btn--primary btn--big btn--block"
            onClick={() => window.location.reload()}
          >
            Opnieuw starten
          </button>
          <details style={{ marginTop: '1rem', textAlign: 'left' }}>
            <summary className="muted">Technische details</summary>
            <p className="muted" style={{ fontSize: '0.85rem' }}>
              {this.state.message}
            </p>
          </details>
        </div>
      </div>
    );
  }
}
