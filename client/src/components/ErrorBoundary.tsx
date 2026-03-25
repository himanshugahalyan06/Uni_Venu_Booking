import React, { Component, type ReactNode } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, info: React.ErrorInfo) {
        console.error("ErrorBoundary caught:", error, info.componentStack);
    }

    handleReset = () => {
        this.setState({ hasError: false, error: null });
        window.location.href = "/";
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8">
                    <div className="glass-card p-16 max-w-lg w-full text-center rounded-[3rem] border-white/10">
                        <div className="w-20 h-20 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mx-auto mb-8">
                            <AlertTriangle className="w-10 h-10 text-rose-500" />
                        </div>
                        <h1 className="text-3xl font-black uppercase tracking-tight mb-4">
                            Something went wrong
                        </h1>
                        <p className="text-white/50 mb-8 text-sm leading-relaxed">
                            An unexpected error occurred. Please try refreshing the page.
                        </p>
                        {this.state.error && (
                            <pre className="text-[11px] text-rose-400/60 bg-rose-500/5 p-4 rounded-2xl mb-8 overflow-auto max-h-32 text-left">
                                {this.state.error.message}
                            </pre>
                        )}
                        <button
                            onClick={this.handleReset}
                            className="premium-btn px-10 py-4 text-sm font-bold uppercase tracking-widest"
                        >
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Go Home
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
