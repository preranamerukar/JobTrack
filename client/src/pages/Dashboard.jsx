import { useEffect, useState } from 'react';
import { ClipboardList, Send, Users, Award } from 'lucide-react';
import { getJobs } from '../api/jobApi';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../utils/formatters';
import { calculateJobStats } from '../utils/jobStats';
import Alert from '../components/ui/Alert';
import Button from '../components/ui/Button';
import StatCard from '../components/dashboard/StatCard';
import RecentApplications from '../components/dashboard/RecentApplications';

export default function Dashboard() {
  const { user } = useAuth();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  // Changing this number makes the effect below run again (used by the Retry button)
  const [reloadKey, setReloadKey] = useState(0);

  // Load the user's applications once when the page opens
  useEffect(() => {
    // "ignore" stops an old response from overwriting newer state
    let ignore = false;

    const loadJobs = async () => {
      setLoading(true);
      setError('');

      try {
        // No filters: we want every application so the counts are complete
        const data = await getJobs();
        if (!ignore) setJobs(data.jobs);
      } catch (err) {
        if (!ignore) setError(getErrorMessage(err));
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    loadJobs();

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  // Turn the list into { total, applied, interviewing, offer }
  const stats = calculateJobStats(jobs);

  // Just the first name for a friendlier greeting
  const firstName = user?.name?.trim().split(' ')[0] || 'there';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Welcome back, {firstName}!</h2>
        <p className="mt-1 text-sm text-gray-500">
          Here is a quick look at your job search.
        </p>
      </div>

      {error ? (
        // If loading failed, show one clear message instead of misleading zeros
        <div className="space-y-4">
          <Alert message={error} />
          <Button variant="secondary" onClick={() => setReloadKey((key) => key + 1)}>
            Try again
          </Button>
        </div>
      ) : (
        <>
          <section
            aria-label="Application statistics"
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            <StatCard
              label="Total Applications"
              value={stats.total}
              icon={ClipboardList}
              color="indigo"
              loading={loading}
            />
            <StatCard
              label="Applied"
              value={stats.applied}
              icon={Send}
              color="blue"
              loading={loading}
            />
            <StatCard
              label="Interviewing"
              value={stats.interviewing}
              icon={Users}
              color="amber"
              loading={loading}
            />
            <StatCard
              label="Offers"
              value={stats.offer}
              icon={Award}
              color="green"
              loading={loading}
            />
          </section>

          <RecentApplications jobs={jobs} loading={loading} />
        </>
      )}
    </div>
  );
}