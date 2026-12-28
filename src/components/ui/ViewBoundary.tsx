import { Component, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ViewBoundaryProps {
  sectionName: string;
  children: ReactNode;
}

interface ViewBoundaryState {
  hasError: boolean;
}

export class ViewBoundary extends Component<ViewBoundaryProps, ViewBoundaryState> {
  state: ViewBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ViewBoundaryState {
    return { hasError: true };
  }

  handleRetry = (): void => {
    this.setState({ hasError: false });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <section className="xv-folio xv-crest-rule p-6 text-center">
          <div className="mx-auto flex max-w-md flex-col items-center gap-3">
            <AlertTriangle
              className="h-8 w-8 text-[var(--accent-crimson-strong)]"
              aria-hidden="true"
            />
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Unable to display {this.props.sectionName}
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Something interrupted loading this section. Your checklist progress is safely saved.
            </p>
            <button
              type="button"
              onClick={this.handleRetry}
              className="xv-regal-cta xv-touch-target mt-1 inline-flex items-center gap-2 px-4 py-2 text-sm"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Try Again</span>
            </button>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
