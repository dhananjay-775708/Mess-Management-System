import React from 'react';
import { AlertTriangle, Inbox, RefreshCw } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
}) => (
  <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
    <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
      <Inbox className="w-6 h-6" />
    </div>
    <div>
      <h3 className="text-sm font-bold text-slate-900">{title}</h3>
      <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">{description}</p>
    </div>
    {actionLabel && onAction && (
      <button
        type="button"
        onClick={onAction}
        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
      >
        {actionLabel}
      </button>
    )}
  </div>
);

export const LoadingSkeleton: React.FC<{ rows?: number }> = ({ rows = 4 }) => (
  <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 animate-pulse">
    <div className="h-4 bg-slate-200 rounded w-1/3" />
    {Array.from({ length: rows }).map((_, idx) => (
      <div key={idx} className="h-10 bg-slate-100 rounded-xl w-full" />
    ))}
  </div>
);

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Unable to load records',
  message,
  onRetry,
}) => (
  <div className="bg-red-50/70 rounded-2xl border border-red-200 p-8 text-center space-y-3">
    <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto">
      <AlertTriangle className="w-6 h-6" />
    </div>
    <div>
      <h3 className="text-sm font-bold text-red-950">{title}</h3>
      <p className="text-xs text-red-700 mt-1 max-w-sm mx-auto">{message}</p>
    </div>
    {onRetry && (
      <button
        type="button"
        onClick={onRetry}
        className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
      >
        <RefreshCw className="w-3.5 h-3.5" />
        <span>Retry</span>
      </button>
    )}
  </div>
);
