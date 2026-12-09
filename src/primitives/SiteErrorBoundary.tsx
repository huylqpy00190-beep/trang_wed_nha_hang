import React from 'react';

interface SiteErrorBoundaryProps {
  siteLabel: string;
  onReset?: () => void;
  children: React.ReactNode;
}

interface SiteErrorBoundaryState {
  error: Error | null;
}

/**
 * Fault-isolation boundary wrapped around each independent restaurant website.
 * Guarantees a runtime exception in Site A never crashes Sites B..J or the Platform Hub.
 */
export class SiteErrorBoundary extends React.Component<
  SiteErrorBoundaryProps,
  SiteErrorBoundaryState
> {
  state: SiteErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): SiteErrorBoundaryState {
    return { error };
  }

  private handleRetry = () => {
    this.setState({ error: null });
    this.props.onReset?.();
  };

  render(): React.ReactNode {
    if (this.state.error) {
      return (
        <div
          role="alert"
          style={{
            minHeight: '60vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            padding: 32,
            textAlign: 'center',
            background: '#0b0d12',
            color: '#f3f4f6',
          }}
        >
          <strong style={{ fontSize: 18 }}>
            Không gian website &ldquo;{this.props.siteLabel}&rdquo; gặp sự cố cục bộ
          </strong>
          <p style={{ margin: 0, maxWidth: 520, opacity: 0.78, fontSize: 14 }}>
            Lỗi đã được cô lập trong phạm vi website này và không ảnh hưởng tới 9 website còn lại.
          </p>
          <code style={{ fontSize: 12, color: '#fca5a5' }}>{this.state.error.message}</code>
          <button
            type="button"
            onClick={this.handleRetry}
            style={{
              marginTop: 8,
              padding: '8px 16px',
              borderRadius: 6,
              border: '1px solid rgba(255,255,255,0.2)',
              background: '#1f2937',
              color: '#fff',
            }}
          >
            Tải lại module website
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
