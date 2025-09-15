
/**
 * Get the progress steps for GAP generation
 */
export const getProgressSteps = (): number[] => {
  const steps = [10, 25, 40, 55, 70, 85, 100];
  return steps;
};

/**
 * Update the generation progress with a small delay
 */
export const updateGenerationProgress = async (
  setGenerationProgress: (value: number) => void,
  progressSteps: number[],
  stepIndex: number
): Promise<void> => {
  if (stepIndex < progressSteps.length) {
    // setGenerationProgress(progressSteps[stepIndex]);
    
    // Add some delay to simulate processing
    await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 700));
  }
};
