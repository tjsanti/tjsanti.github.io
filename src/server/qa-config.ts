import { isQAEnabled } from '../lib/qa.ts';

// Vite only exposes private build variables through explicit property accesses.
export const qaEnabledForBuild = isQAEnabled({
  QA_ENABLED: import.meta.env.QA_ENABLED,
  VERCEL_ENV: import.meta.env.VERCEL_ENV,
});

export const showQAForBuild = qaEnabledForBuild ||
  (import.meta.env.QA_DEMO === '1' && import.meta.env.VERCEL_ENV !== 'production');
