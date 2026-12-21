// Key used to store the JWT in localStorage
export const TOKEN_KEY = 'jobtrack_token';

// Must match the enum in the backend JobApplication model
export const JOB_STATUSES = [
  'Applied',
  'Interviewing',
  'Offer',
  'Rejected',
  'Withdrawn',
];

// Badge colours per status (used in Batch 2)
export const STATUS_COLORS = {
  Applied: 'bg-blue-100 text-blue-700',
  Interviewing: 'bg-amber-100 text-amber-700',
  Offer: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
  Withdrawn: 'bg-gray-100 text-gray-700',
};