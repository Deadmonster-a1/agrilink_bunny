import React from 'react';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { AIInsight } from '../lib/mockData';

interface Props {
  insight: AIInsight;
}

export function AIInsightAlert({ insight }: Props) {
  const isWarning = insight.type === 'warning';
  const isSuccess = insight.type === 'success';
  const isInfo = insight.type === 'info';

  const icon = isWarning ? <AlertCircle className="text-red-500" size={20} /> :
               isSuccess ? <CheckCircle2 className="text-green-500" size={20} /> :
               <Info className="text-blue-500" size={20} />;

  const bgColor = isWarning ? 'bg-red-50/50 border-red-100' :
                  isSuccess ? 'bg-green-50/50 border-green-100' :
                  'bg-blue-50/50 border-blue-100';

  return (
    <div className={`p-4 rounded-xl border ${bgColor} flex gap-4 items-start`}>
      <div className="flex-shrink-0 mt-0.5">{icon}</div>
      <div className="flex-1">
        <div className="flex justify-between items-start mb-1">
          <h5 className="font-semibold text-charcoal text-sm">{insight.title}</h5>
          <span className="text-xs text-charcoal/50 font-mono">
            {new Date(insight.timestamp).toLocaleDateString()}
          </span>
        </div>
        <p className="text-sm text-charcoal/80 leading-relaxed">
          {insight.description}
        </p>
      </div>
    </div>
  );
}
