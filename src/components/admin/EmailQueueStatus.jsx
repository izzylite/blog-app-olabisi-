import { useState, useEffect } from 'react';
import { httpsCallable } from 'firebase/functions';
import { functions } from '../../lib/firebase';
import { toast } from 'react-toastify';
import { Mail, Send, RefreshCw, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

/**
 * Email Queue Status Component
 * 
 * Displays email queue statistics and allows manual processing
 */
const EmailQueueStatus = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  /**
   * Fetch queue statistics
   */
  const fetchStats = async () => {
    try {
      setLoading(true);
      const getStats = httpsCallable(functions, 'getEmailQueueStats');
      const result = await getStats();

      // Handle both success and error cases
      if (result.data.success) {
        setStats(result.data.data);
      } else if (result.data.data) {
        // Function returned error but with default stats
        setStats(result.data.data);
        console.warn('Queue stats returned with error:', result.data.error);
      }
    } catch (error) {
      console.error('Error fetching queue stats:', error);

      // Set default stats on error
      setStats({
        queue: {
          pending: 0,
          sent: 0,
          failed: 0,
        },
        today: {
          sent: 0,
          failed: 0,
          limit: 500,
          remaining: 500,
        },
      });

      toast.error('Failed to fetch queue statistics');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Manually trigger queue processing
   */
  const handleProcessQueue = async () => {
    if (!confirm('Process email queue now? This will send pending emails up to the daily limit.')) {
      return;
    }

    try {
      setProcessing(true);
      const processQueue = httpsCallable(functions, 'processEmailQueue');
      const result = await processQueue();
      
      if (result.data.success) {
        const { sent, failed, remaining } = result.data.data;
        toast.success(`Sent ${sent} emails. Failed: ${failed}. Remaining today: ${remaining}`);
        
        // Refresh stats
        await fetchStats();
      }
    } catch (error) {
      console.error('Error processing queue:', error);
      toast.error('Failed to process queue: ' + error.message);
    } finally {
      setProcessing(false);
    }
  };

  useEffect(() => {
    fetchStats();
    
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-center">
          <RefreshCw className="w-6 h-6 text-gray-400 animate-spin" />
          <span className="ml-2 text-gray-600">Loading queue status...</span>
        </div>
      </div>
    );
  }

  if (!stats) {
    return null;
  }

  const { queue, today } = stats;
  const percentUsed = (today.sent / today.limit) * 100;

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Mail className="w-6 h-6 text-primary mr-2" />
          <h2 className="text-xl font-semibold">Email Queue Status</h2>
        </div>
        <div className="flex gap-2">
          <button
            onClick={fetchStats}
            disabled={loading}
            className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            onClick={handleProcessQueue}
            disabled={processing || today.remaining === 0}
            className="px-4 py-2 text-sm bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            {processing ? 'Processing...' : 'Process Queue'}
          </button>
        </div>
      </div>

      {/* Daily Limit Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Daily Sending Limit</span>
          <span className="text-sm text-gray-600">
            {today.sent} / {today.limit} ({percentUsed.toFixed(1)}%)
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all ${
              percentUsed >= 100 ? 'bg-red-500' : percentUsed >= 80 ? 'bg-yellow-500' : 'bg-green-500'
            }`}
            style={{ width: `${Math.min(percentUsed, 100)}%` }}
          />
        </div>
        <p className="text-xs text-gray-500 mt-1">
          {today.remaining > 0 ? (
            <span className="text-green-600">✓ {today.remaining} emails remaining today</span>
          ) : (
            <span className="text-red-600">⚠ Daily limit reached. Queue will resume tomorrow.</span>
          )}
        </p>
      </div>

      {/* Queue Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Pending */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 font-medium">Pending</p>
              <p className="text-2xl font-bold text-blue-900">{queue.pending}</p>
            </div>
            <Clock className="w-8 h-8 text-blue-400" />
          </div>
          <p className="text-xs text-blue-600 mt-2">Waiting to be sent</p>
        </div>

        {/* Sent */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600 font-medium">Sent</p>
              <p className="text-2xl font-bold text-green-900">{queue.sent}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-400" />
          </div>
          <p className="text-xs text-green-600 mt-2">Successfully delivered</p>
        </div>

        {/* Failed */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-red-600 font-medium">Failed</p>
              <p className="text-2xl font-bold text-red-900">{queue.failed}</p>
            </div>
            <XCircle className="w-8 h-8 text-red-400" />
          </div>
          <p className="text-xs text-red-600 mt-2">Delivery failed</p>
        </div>

        {/* Today's Stats */}
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-600 font-medium">Today</p>
              <p className="text-2xl font-bold text-purple-900">{today.sent}</p>
            </div>
            <AlertCircle className="w-8 h-8 text-purple-400" />
          </div>
          <p className="text-xs text-purple-600 mt-2">Sent today</p>
        </div>
      </div>

      {/* Info Box */}
      {queue.pending > 0 && (
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start">
            <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">Queue Information</p>
              <ul className="list-disc list-inside space-y-1 text-xs">
                <li>Emails are processed automatically every day at 9:00 AM UTC</li>
                <li>You can manually process the queue using the "Process Queue" button</li>
                <li>Processing stops when daily limit is reached</li>
                <li>Failed emails are retried up to 3 times</li>
                <li>Queue automatically resumes the next day</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Warning if limit reached */}
      {today.remaining === 0 && queue.pending > 0 && (
        <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start">
            <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 mr-2 flex-shrink-0" />
            <div className="text-sm text-yellow-800">
              <p className="font-medium">Daily limit reached</p>
              <p className="text-xs mt-1">
                You have {queue.pending} pending emails. They will be sent automatically tomorrow at 9:00 AM UTC.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmailQueueStatus;

