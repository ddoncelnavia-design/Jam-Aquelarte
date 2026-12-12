import React, { Component, ErrorInfo, ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'Ocurrió un inconveniente inesperado.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught app error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
    window.location.hash = '';
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FFEFE0] text-[#303069] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#303069]/15 rounded-2xl p-8 shadow-xl space-y-4">
            <span className="text-xs font-sans uppercase tracking-[0.2em] text-[#893B68] font-bold block">
              Fundación Cultural Aquelarte
            </span>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#303069]">
              Algo no cargó como esperábamos
            </h1>
            <p className="text-sm font-sans text-[#303069]/80 leading-relaxed">
              Si estabas intentando entrar al panel de edición o guardar un cambio, verifica tu conexión y vuelve a recargar la página.
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex items-center gap-2 bg-[#303069] text-[#FFEFE0] hover:bg-[#893B68] px-5 py-2.5 rounded-full text-xs font-sans font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Recargar página</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
