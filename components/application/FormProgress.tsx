// components/application/FormProgress.tsx
interface FormProgressProps {
  currentStep: number;
  totalSteps: number;
  steps?: string[];
}

export default function FormProgress({ currentStep, totalSteps, steps }: FormProgressProps) {
  const defaultSteps = Array.from({ length: totalSteps }, (_, i) => `Step ${i + 1}`);
  const stepLabels = steps || defaultSteps;

  return (
    <div className="w-full">
      <div className="flex justify-between mb-2">
        {stepLabels.map((step, index) => (
          <div
            key={index}
            className={`text-xs ${
              index + 1 <= currentStep ? 'text-blue-600 font-medium' : 'text-gray-400'
            }`}
          >
            <span className="hidden sm:inline">{step}</span>
            <span className="sm:hidden">{index + 1}</span>
          </div>
        ))}
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        />
      </div>
    </div>
  );
}