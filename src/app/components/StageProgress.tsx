import { Check } from 'lucide-react';

interface StageProgressProps {
  currentStage: number; // 0 = Registration, 1-4 = Stages, 5 = Complete
}

export function StageProgress({ currentStage }: StageProgressProps) {
  const stages = [
    { number: 0, label: 'Registration', shortLabel: 'Register' },
    { number: 1, label: 'Verification', shortLabel: 'Verify' },
    { number: 2, label: 'Submission', shortLabel: 'Submit' },
    { number: 3, label: 'Standardization', shortLabel: 'Standard' },
    { number: 4, label: 'Matching', shortLabel: 'Match' },
  ];

  return (
    <div className="bg-white border-b border-gray-200 py-6 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between">
          {stages.map((stage, index) => (
            <div key={stage.number} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                {/* Circle */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                    currentStage > stage.number
                      ? 'bg-gradient-to-br from-green-500 to-green-600 text-white'
                      : currentStage === stage.number
                      ? 'bg-gradient-to-br from-blue-600 to-green-600 text-white shadow-lg scale-110'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {currentStage > stage.number ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <span>{stage.number === 0 ? 'R' : stage.number}</span>
                  )}
                </div>
                
                {/* Label */}
                <span
                  className={`text-xs sm:text-sm mt-2 transition-colors font-medium ${
                    currentStage >= stage.number
                      ? 'text-blue-600'
                      : 'text-gray-500'
                  }`}
                >
                  <span className="hidden sm:inline">{stage.label}</span>
                  <span className="sm:hidden">{stage.shortLabel}</span>
                </span>
              </div>
              
              {/* Connector Line */}
              {index < stages.length - 1 && (
                <div
                  className={`h-0.5 flex-1 transition-all duration-300 ${
                    currentStage > stage.number
                      ? 'bg-gradient-to-r from-green-500 to-green-600'
                      : currentStage === stage.number
                      ? 'bg-gradient-to-r from-blue-600 to-gray-300'
                      : 'bg-gray-300'
                  }`}
                ></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
