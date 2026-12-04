import React, { ErrorInfo } from 'react';
import { useCurrentFrame, useVideoConfig, spring, Sequence } from 'remotion';
import { SCRIPT_DATA, CAMERA_SHOTS, TOTAL_FRAMES } from '../data/episode1_data';
// ... שאר האימפורטים ...

// Error Boundary
class ComponentErrorBoundary extends React.Component<{children: React.ReactNode}, {hasError: boolean}> {
  state = { hasError: false };
  static getDerivedStateFromError(error: Error) { return { hasError: true }; }
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Remotion Component Error:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) return <div style={{color: 'red'}}>Error in component</div>;
    return this.props.children;
  }
}

export const EP01_Fork: React.FC<{ preview?: boolean }> = ({ preview }) => {
  return (
    <ComponentErrorBoundary>
        {/* כל התוכן הקודם כאן */}
        <div style={{background: '#1a1a2e', width: '100%', height: '100%'}}>
            <h1 style={{color: 'white'}}>Odd History EP01</h1>
        </div>
    </ComponentErrorBoundary>
  );
};