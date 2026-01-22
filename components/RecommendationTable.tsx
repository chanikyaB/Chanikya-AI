
import React from 'react';
import { Recommendation } from '../types';

interface RecommendationTableProps {
  recommendations: Recommendation[];
}

const RecommendationTable: React.FC<RecommendationTableProps> = ({ recommendations }) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
      <table className="min-w-full divide-y divide-slate-200 bg-white">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Investment Type</th>
            <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Allocation</th>
            <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Tenure</th>
            <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Risk Level</th>
            <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Rationale</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-200">
          {recommendations.map((rec, idx) => (
            <tr key={idx} className="hover:bg-indigo-50/30 transition">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-indigo-900">{rec.investmentType}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{rec.allocation}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{rec.tenure}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  rec.riskLevel.toLowerCase().includes('low') ? 'bg-green-100 text-green-700' :
                  rec.riskLevel.toLowerCase().includes('moderate') ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {rec.riskLevel}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-slate-500 leading-relaxed max-w-md">{rec.rationale}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecommendationTable;
