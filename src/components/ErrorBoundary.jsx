import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{
          padding: 40, minHeight: '100vh',
          background: '#07080f', color: '#edf0fb',
          fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif',
        }}>
          <h2 style={{ color: '#ef4444', marginBottom: 12 }}>App failed to load</h2>
          <pre style={{ fontSize: 12, color: '#a0aac4', whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
            {this.state.error?.toString()}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}
