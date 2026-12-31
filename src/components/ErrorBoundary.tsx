import { Component, type ErrorInfo, type ReactNode } from 'react';
import { BUSINESS_CONFIG } from '@/config/businessConfig';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error caught by ErrorBoundary:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center bg-[#FAF9F6] px-4 text-center text-[#292929]">
          <h2 className="font-serif text-2xl sm:text-3xl">{BUSINESS_CONFIG.businessName}</h2>
          <p className="mt-3 text-sm text-[#5C5B57]">An unexpected error occurred. Please refresh or return to home.</p>
          <button
            onClick={() => {
              this.setState({ hasError: false });
              window.location.href = '/';
            }}
            className="mt-6 rounded-full bg-[#E85A0C] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#cf4e08]"
          >
            Reload Home
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
