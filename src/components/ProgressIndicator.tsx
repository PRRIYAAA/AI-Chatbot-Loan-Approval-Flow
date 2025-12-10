import { Check, Handshake, IdCard, BarChart3, FileCheck } from 'lucide-react';

type Stage = 'greeting' | 'purpose' | 'sales' | 'verification' | 'underwriting' | 'sanction' | 'rejected';

interface ProgressIndicatorProps {
  currentStage: Stage;
}

export function ProgressIndicator({ currentStage }: ProgressIndicatorProps) {
  const stages = [
    { key: 'sales', label: 'Sales', icon: Handshake },
    { key: 'verification', label: 'KYC', icon: IdCard },
    { key: 'underwriting', label: 'Underwriting', icon: BarChart3 },
    { key: 'sanction', label: 'Approval', icon: FileCheck }
  ];

  const getStageIndex = (stage: Stage): number => {
    const stageMap: Record<Stage, number> = {
      greeting: -1,
      purpose: -1,
      sales: 0,
      verification: 1,
      underwriting: 2,
      sanction: 3,
      rejected: 2
    };
    return stageMap[stage] ?? -1;
  };

  const currentIndex = getStageIndex(currentStage);

  return (
    <div className="flex items-center justify-between">
      {stages.map((stage, index) => {
        const Icon = stage.icon;
        const isActive = index === currentIndex;
        const isCompleted = index < currentIndex;
        const isUpcoming = index > currentIndex;

        return (
          <div key={stage.key} className="flex items-center flex-1">
            <div className="flex flex-col items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  isCompleted
                    ? 'bg-green-500 text-white'
                    : isActive
                    ? 'bg-[#0047AB] text-white ring-4 ring-[#0047AB]/20'
                    : 'bg-gray-200 text-gray-400'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <Icon className="w-5 h-5" />
                )}
              </div>
              <span
                className={`mt-2 text-xs ${
                  isActive ? 'text-[#0047AB]' : isCompleted ? 'text-green-600' : 'text-gray-400'
                }`}
              >
                {stage.label}
              </span>
            </div>
            
            {index < stages.length - 1 && (
              <div className="flex-1 h-0.5 -mt-6 mx-2">
                <div
                  className={`h-full transition-all ${
                    isCompleted ? 'bg-green-500' : 'bg-gray-200'
                  }`}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
