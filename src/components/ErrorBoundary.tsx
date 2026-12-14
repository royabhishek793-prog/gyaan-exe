import React from 'react';

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    let message = error.message || 'An unexpected editorial rendering error occurred.';
    try {
      const parsed = JSON.parse(error.message);
      if (parsed && typeof parsed.error === 'string') {
        message = `${parsed.error} (Operation: ${parsed.operationType ?? 'unknown'}, Path: ${parsed.path ?? 'n/a'})`;
      }
    } catch {
      // Plain error message
    }
    return { hasError: true, errorMessage: message };
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF7F0] dark:bg-[#101216] text-[#111618] dark:text-[#F6F3EB] flex items-center justify-center p-6">
          <div className="max-w-lg w-full border-2 border-[#111618] dark:border-[#F6F3EB]/25 bg-white dark:bg-[#171A20] p-8 zine-shadow">
            <p className="font-mono text-xs tracking-wider text-[#6422C9] dark:text-[#E9E900] mb-3">
              GYAAN.exe · RECOVERY MODE
            </p>
            <h1 className="font-serif text-3xl mb-3">Something tripped in the printing press.</h1>
            <p className="text-sm text-[#525960] dark:text-[#A1A6AF] mb-6 leading-relaxed">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, errorMessage: '' });
                window.location.hash = '#/';
              }}
              className="px-5 py-2.5 bg-[#111618] text-[#E9E900] dark:bg-[#E9E900] dark:text-[#111618] text-sm font-display font-semibold hover:opacity-90 transition-opacity"
            >
              Return to front page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
