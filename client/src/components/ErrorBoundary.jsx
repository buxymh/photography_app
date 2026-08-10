import { Component } from "react";
import { AlertTriangle } from "lucide-react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  handleReload = () => {
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-background text-ink px-6 text-center">
          <AlertTriangle size={40} className="text-primary mb-6" />
          <h1 className="font-display font-bold text-2xl mb-3">
            Something went wrong
          </h1>
          <p className="text-muted max-w-sm mb-8">
            An unexpected error occurred. Try reloading the page.
          </p>
          <button
            onClick={this.handleReload}
            className="px-6 py-3 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-hover transition-colors"
          >
            Back to home
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;