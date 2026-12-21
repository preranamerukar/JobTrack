import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createJob } from '../api/jobApi';
import { getErrorMessage } from '../utils/formatters';
import JobForm from '../components/jobs/JobForm';

export default function AddApplication() {
  const navigate = useNavigate();

  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  // Called by JobForm after all of its checks pass
  const handleSubmit = async (payload) => {
    // Blocks a second save while one is already running
    if (submitting) return;

    setSubmitting(true);
    setServerError('');

    try {
      const data = await createJob(payload);
      // Go back to the list and show a one-time success message there.
      // "submitting" stays true, so the button stays disabled until the page changes.
      navigate('/applications', {
        state: { success: `The application at ${data.job.company} was added.` },
      });
    } catch (err) {
      setServerError(getErrorMessage(err));
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500">
        Add a new job application to track its progress.
      </p>

      <JobForm
        onSubmit={handleSubmit}
        submitting={submitting}
        serverError={serverError}
        submitLabel="Add application"
        omitEmptyOptional={true}
        cancelTo="/applications"
      />
    </div>
  );
}