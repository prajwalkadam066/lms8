import { useState } from 'react';
import { Mail, Send, Clock, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { getApiBaseUrl } from '../utils/api';

interface NotificationResult {
  success: boolean;
  message: string;
  data?: {
    total_emails_sent: number;
    notifications_sent: number;
    errors_count: number;
    execution_time: string;
    notifications: Array<{
      license_id: string;
      serial_no: string;
      tool_name: string;
      days_until_expiry: number;
      emails_sent: number;
      recipients: Array<{
        email: string;
        name: string;
        type: string;
        status: string;
      }>;
    }>;
    errors: string[];
  };
  error?: string;
}

function NotificationCenter() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<NotificationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const checkAndSendNotifications = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(`${getApiBaseUrl()}/license_notifications.php`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      setResult(data);

      if (!data.success) {
        setError(data.error || 'Failed to send notifications');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send notifications');
    } finally {
      setLoading(false);
    }
  };

  const sendManualNotification = async (licenseId: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${getApiBaseUrl()}/license_notifications.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          license_id: licenseId,
          force_send: true
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        // Refresh the main results
        await checkAndSendNotifications();
      } else {
        setError(data.error || 'Failed to send manual notification');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send manual notification');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Notification Center</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage license expiration notifications
          </p>
        </div>
        
        <button
          onClick={checkAndSendNotifications}
          disabled={loading}
          className="flex items-center bg-blue-600 dark:bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Processing...
            </>
          ) : (
            <>
              <Send className="h-5 w-5 mr-2" />
              Check & Send Notifications
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 p-4 rounded-lg flex items-start">
          <XCircle className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-semibold">Error</h3>
            <p>{error}</p>
          </div>
        </div>
      )}

      {result && (
        <div className="bg-white dark:bg-dark-800 rounded-lg shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200 dark:border-dark-600">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Notification Results
              </h2>
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                <Clock className="h-4 w-4 mr-1" />
                {result.data?.execution_time}
              </div>
            </div>
          </div>

          <div className="p-6">
            {result.success ? (
              <div className="space-y-6">
                {/* Summary Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-center">
                      <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400 mr-3" />
                      <div>
                        <p className="text-2xl font-bold text-green-900 dark:text-green-100">
                          {result.data?.total_emails_sent || 0}
                        </p>
                        <p className="text-green-700 dark:text-green-300">Emails Sent</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                    <div className="flex items-center">
                      <Mail className="h-8 w-8 text-blue-600 dark:text-blue-400 mr-3" />
                      <div>
                        <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                          {result.data?.notifications_sent || 0}
                        </p>
                        <p className="text-blue-700 dark:text-blue-300">Notifications</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-800">
                    <div className="flex items-center">
                      <AlertCircle className="h-8 w-8 text-red-600 dark:text-red-400 mr-3" />
                      <div>
                        <p className="text-2xl font-bold text-red-900 dark:text-red-100">
                          {result.data?.errors_count || 0}
                        </p>
                        <p className="text-red-700 dark:text-red-300">Errors</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notifications Details */}
                {result.data?.notifications && result.data.notifications.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Sent Notifications
                    </h3>
                    <div className="space-y-4">
                      {result.data.notifications.map((notification, index) => (
                        <div key={index} className="bg-gray-50 dark:bg-dark-700 p-4 rounded-lg border border-gray-200 dark:border-dark-600">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white">
                                {notification.tool_name}
                              </h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                Serial: {notification.serial_no}
                              </p>
                            </div>
                            <div className="text-right">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                notification.days_until_expiry <= 0 
                                  ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                                  : notification.days_until_expiry <= 5
                                  ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                                  : 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
                              }`}>
                                {notification.days_until_expiry <= 0 
                                  ? 'Expired' 
                                  : `${notification.days_until_expiry} days left`
                                }
                              </span>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-gray-600 dark:text-gray-400">Emails Sent:</span>
                              <span className="ml-2 font-medium text-gray-900 dark:text-white">
                                {notification.emails_sent}
                              </span>
                            </div>
                          </div>

                          {notification.recipients && notification.recipients.length > 0 && (
                            <div className="mt-3">
                              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Recipients:</p>
                              <div className="space-y-1">
                                {notification.recipients.map((recipient, recipientIndex) => (
                                  <div key={recipientIndex} className="flex items-center justify-between text-sm">
                                    <span className="text-gray-600 dark:text-gray-400">
                                      {recipient.email} ({recipient.type})
                                    </span>
                                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                      recipient.status === 'sent'
                                        ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                                        : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                                    }`}>
                                      {recipient.status}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Errors */}
                {result.data?.errors && result.data.errors.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-4">
                      Errors
                    </h3>
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                      <ul className="list-disc list-inside space-y-1">
                        {result.data.errors.map((error, index) => (
                          <li key={index} className="text-red-700 dark:text-red-400 text-sm">
                            {error}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* No notifications case */}
                {(!result.data?.notifications || result.data.notifications.length === 0) && 
                 (!result.data?.errors || result.data.errors.length === 0) && (
                  <div className="text-center py-8">
                    <Mail className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">
                      No license expiration notifications needed at this time.
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <XCircle className="h-12 w-12 text-red-400 mx-auto mb-4" />
                <p className="text-red-600 dark:text-red-400">
                  {result.error || 'Failed to process notifications'}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Information Panel */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          How It Works
        </h3>
        <div className="space-y-2 text-blue-800 dark:text-blue-200">
          <p>• Notifications are sent for licenses expiring in 30, 15, 5, 1 days and on expiration day</p>
          <p>• Both clients and admin (accounts.ho@cybaemtech.com) receive notifications</p>
          <p>• Each notification is sent only once per day to avoid spam</p>
          <p>• All notification activities are logged in the database</p>
          <p>• Emails are sent using PHP mail() function without SMTP dependency</p>
        </div>
      </div>
    </div>
  );
}

export default NotificationCenter;