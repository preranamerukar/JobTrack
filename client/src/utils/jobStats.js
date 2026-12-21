// Turns a list of job applications into the numbers shown on the dashboard.
// It only counts what it is given. The backend already sends only the
// logged-in user's applications, so no other user's data can be included.
export const calculateJobStats = (jobs = []) => {
  const stats = {
    total: jobs.length,
    applied: 0,
    interviewing: 0,
    offer: 0,
  };

  // Go through the list once and add one to the matching counter.
  // Rejected and Withdrawn are not shown on a card, so they only count toward the total.
  for (const job of jobs) {
    if (job.status === 'Applied') stats.applied += 1;
    else if (job.status === 'Interviewing') stats.interviewing += 1;
    else if (job.status === 'Offer') stats.offer += 1;
  }

  return stats;
};