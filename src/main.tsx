import {Component, type ReactNode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<{children: ReactNode}, ErrorBoundaryState> {
  state: ErrorBoundaryState = {hasError: false};

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {hasError: true};
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#E5E5E3] px-6 text-center text-[#252525]">
          <p className="font-heading text-xl font-semibold">
            Personal Fight — Muay Thai Personal
          </p>
          <p className="mt-2 max-w-md text-sm text-[#666666]">
            Não foi possível carregar a página corretamente. Recarregue para
            tentar novamente.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-sm bg-[#A52A2A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B83232]"
          >
            Recarregar página
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
