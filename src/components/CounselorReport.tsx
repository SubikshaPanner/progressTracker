import React from 'react';
import { User, FileText, TrendingUp, AlertCircle, CheckCircle, Clock } from 'lucide-react';

const CounselorReport: React.FC = () => {
  const reportData = {
    overallScore: 8.2,
    improvements: [
      'Consistent meditation practice',
      'Better mood stability',
      'Increased exercise frequency'
    ],
    concerns: [
      'High video consumption on weekdays',
      'Occasional stress spikes',
      'Incomplete sleep tracking'
    ],
    recommendations: [
      'Continue current mindfulness routine',
      'Set screen time boundaries',
      'Focus on stress management techniques',
      'Maintain exercise consistency'
    ],
    nextReview: '2025-01-15',
    status: 'approved'
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-teal-100">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <div className="bg-gradient-to-r from-teal-500 to-teal-600 p-3 rounded-full">
            <User className="h-8 w-8 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-gray-900">Counselor Report</h3>
            <p className="text-gray-600">Professional wellness assessment</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 bg-green-100 px-4 py-2 rounded-full">
          <CheckCircle className="h-5 w-5 text-green-600" />
          <span className="text-sm font-medium text-green-700 capitalize">{reportData.status}</span>
        </div>
      </div>

      {/* Overall Score */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-medium mb-2">Overall Wellness Score</h4>
              <div className="text-4xl font-bold">{reportData.overallScore}/10</div>
              <p className="text-teal-100 mt-2">Excellent progress this week!</p>
            </div>
            <TrendingUp className="h-12 w-12 opacity-80" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Improvements */}
        <div className="bg-green-50 rounded-xl p-6 border border-green-200">
          <div className="flex items-center space-x-2 mb-4">
            <CheckCircle className="h-6 w-6 text-green-600" />
            <h4 className="font-semibold text-green-800">Improvements</h4>
          </div>
          <ul className="space-y-3">
            {reportData.improvements.map((improvement, index) => (
              <li key={index} className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                <span className="text-green-700 text-sm">{improvement}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Concerns */}
        <div className="bg-orange-50 rounded-xl p-6 border border-orange-200">
          <div className="flex items-center space-x-2 mb-4">
            <AlertCircle className="h-6 w-6 text-orange-600" />
            <h4 className="font-semibold text-orange-800">Areas of Concern</h4>
          </div>
          <ul className="space-y-3">
            {reportData.concerns.map((concern, index) => (
              <li key={index} className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                <span className="text-orange-700 text-sm">{concern}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Recommendations */}
        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
          <div className="flex items-center space-x-2 mb-4">
            <FileText className="h-6 w-6 text-blue-600" />
            <h4 className="font-semibold text-blue-800">Recommendations</h4>
          </div>
          <ul className="space-y-3">
            {reportData.recommendations.map((recommendation, index) => (
              <li key={index} className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                <span className="text-blue-700 text-sm">{recommendation}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action Items */}
      <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
        <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
          <Clock className="h-5 w-5 mr-2 text-teal-500" />
          Next Steps
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4">
            <h5 className="font-medium text-gray-900 mb-2">Immediate Actions</h5>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Set daily screen time limits</li>
              <li>• Practice deep breathing exercises</li>
              <li>• Complete sleep hygiene module</li>
            </ul>
          </div>
          <div className="bg-white rounded-lg p-4">
            <h5 className="font-medium text-gray-900 mb-2">Next Review</h5>
            <div className="text-sm text-gray-600">
              <p>Scheduled for: <strong>{reportData.nextReview}</strong></p>
              <p className="mt-1">Focus: Stress management assessment</p>
            </div>
          </div>
        </div>
      </div>

      {/* Counselor Signature */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-teal-400 to-teal-500 rounded-full flex items-center justify-center">
              <User className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="font-medium text-gray-900">Dr. Sarah Wilson</div>
              <div className="text-sm text-gray-600">Licensed Wellness Counselor</div>
            </div>
          </div>
          <div className="text-sm text-gray-500">
            Report generated on {new Date().toLocaleDateString()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CounselorReport;