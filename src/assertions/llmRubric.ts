import { matchesLlmRubric } from '../matchers';
import invariant from '../util/invariant';

import type { AssertionParams, GradingResult } from '../types';

export const handleLlmRubric = ({
  assertion,
  renderedValue,
  outputString,
  test,
}: AssertionParams): Promise<GradingResult> => {
  invariant(
    typeof renderedValue === 'string' ||
      typeof renderedValue === 'object' ||
      typeof renderedValue === 'undefined',
    '"llm-rubric" assertion type must have a string or object value',
  );
  if (test.options?.rubricPrompt && typeof test.options.rubricPrompt === 'object') {
    test.options.rubricPrompt = JSON.stringify(test.options.rubricPrompt);
  }

  // Support legacy configs that used `rubric` instead of `value`
  const legacyRubric = (assertion as any)?.rubric;
  const rubricText =
    (typeof renderedValue === 'string' || typeof renderedValue === 'object') && renderedValue
      ? renderedValue
      : legacyRubric || '';

  // Update the assertion value. This allows the web view to display the prompt consistently
  (assertion as any).value = (assertion as any).value || legacyRubric;

  return matchesLlmRubric(rubricText || '', outputString, test.options, test.vars, assertion);
};
