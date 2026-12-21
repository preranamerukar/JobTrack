// Turns any axios error into one readable message.
// The backend sends either { message } or { message, errors: [...] }.
export const getErrorMessage = (error) => {
  if (error.response) {
    const data = error.response.data || {};

    if (Array.isArray(data.errors) && data.errors.length > 0) {
      return data.errors.join('. ');
    }

    return data.message || 'Something went wrong. Please try again.';
  }

  // No response at all: the server is down or unreachable
  return 'Cannot reach the server. Please check that the backend is running.';
};

// "2026-12-15T00:00:00.000Z" -> "15 Dec 2026" (UTC avoids off-by-one-day errors)
export const formatDate = (isoString) => {
  if (!isoString) return '-';
  return new Date(isoString).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
};

// "2026-12-15T00:00:00.000Z" -> "2026-12-15" (for <input type="date"> in Batch 3)
export const toInputDate = (isoString) => {
  if (!isoString) return '';
  return new Date(isoString).toISOString().slice(0, 10);
};