import { useState, useEffect } from 'react';
import { Bell, Save, AlertCircle, CheckCircle } from 'lucide-react';
import { getApiBaseUrl } from '../utils/api';

interface NotificationSettings {
  id?: string;
  email_notifications_enabled: boolean;
  notification_days: number[];
  notification_time: string;
  timezone: string;
}

function NotificationSettings() {
  const [settings, setSettings] = useState<NotificationSettings>({
    email_notifications_enabled: true,
    notification_days: [30, 15, 5, 1, 0],
    notification_time: '09:00',
    timezone: 'UTC'
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await fetch(`${getApiBaseUrl()}/notification_settings.php`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success) {
        setSettings(result.data);
      } else {
        throw new Error(result.error || 'Failed to fetch settings');
      }
    } catch (err) {
      console.error('Error fetching notification settings:', err);
      setMessage({ type: 'error', text: 'Failed to load notification settings' });
      
      // Fallback to default settings if API fails
      setSettings({
        email_notifications_enabled: true,
        notification_days: [30, 15, 5, 1, 0],
        notification_time: '09:00',
        timezone: 'UTC'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);

    try {
      const settingsData = {
        email_notifications_enabled: settings.email_notifications_enabled,
        notification_days: settings.notification_days,
        notification_time: settings.notification_time,
        timezone: settings.timezone
      };

      const response = await fetch(`${getApiBaseUrl()}/notification_settings.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settingsData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success) {
        setMessage({ type: 'success', text: result.message || 'Notification settings saved successfully!' });
        // Update local settings with saved data
        if (result.data) {
          setSettings(result.data);
        }
      } else {
        throw new Error(result.error || 'Failed to save settings');
      }
    } catch (err) {
      console.error('Error saving notification settings:', err);
      setMessage({ type: 'error', text: 'Failed to save notification settings' });
    } finally {
      setSaving(false);
    }
  };

  const handleDayToggle = (day: number) => {
    const newDays = settings.notification_days.includes(day)
      ? settings.notification_days.filter(d => d !== day)
      : [...settings.notification_days, day].sort((a, b) => b - a);
    
    setSettings({ ...settings, notification_days: newDays });
  };

  const dayOptions = [
    { value: 30, label: '30 days before' },
    { value: 15, label: '15 days before' },
    { value: 5, label: '5 days before' },
    { value: 1, label: '1 day before' },
    { value: 0, label: 'On expiry date' }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-dark-800 rounded-lg shadow-sm p-6">
      <div className="flex items-center mb-6">
        <Bell className="h-6 w-6 text-blue-600 mr-2" />
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Notification Settings
        </h2>
      </div>

      {message && (
        <div className={`flex items-center p-4 rounded-lg mb-6 ${
          message.type === 'success' 
            ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400' 
            : 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400'
        }`}>
          {message.type === 'success' ? (
            <CheckCircle className="h-5 w-5 mr-2" />
          ) : (
            <AlertCircle className="h-5 w-5 mr-2" />
          )}
          {message.text}
        </div>
      )}

      <div className="space-y-6">
        {/* Email Notifications Toggle */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Email Notifications
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Receive email reminders for license expirations
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.email_notifications_enabled}
              onChange={(e) => setSettings({ 
                ...settings, 
                email_notifications_enabled: e.target.checked 
              })}
              className="sr-only peer"
              aria-label="Enable email notifications"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
          </label>
        </div>

        {/* Notification Days */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
            Notification Schedule
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Choose when to receive expiry reminders
          </p>
          <div className="space-y-3">
            {dayOptions.map((option) => (
              <label key={option.value} className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.notification_days.includes(option.value)}
                  onChange={() => handleDayToggle(option.value)}
                  disabled={!settings.email_notifications_enabled}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 disabled:opacity-50"
                  aria-label={`Notify ${option.label}`}
                />
                <span className={`ml-3 text-sm ${
                  settings.email_notifications_enabled 
                    ? 'text-gray-900 dark:text-white' 
                    : 'text-gray-400 dark:text-gray-500'
                }`}>
                  {option.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Notification Time */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
            Notification Time
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            What time should we send daily notifications?
          </p>
          <input
            type="time"
            value={settings.notification_time}
            onChange={(e) => setSettings({ ...settings, notification_time: e.target.value })}
            disabled={!settings.email_notifications_enabled}
            className="block w-32 rounded-lg border border-gray-300 dark:border-dark-600 bg-white dark:bg-dark-700 px-3 py-2 text-gray-900 dark:text-gray-100 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-400/20 disabled:opacity-50"
            aria-label="Notification time"
          />
        </div>

        {/* Timezone */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
            Timezone
          </h3>
          <select
            value={settings.timezone}
            onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
            disabled={!settings.email_notifications_enabled}
            className="block w-64 rounded-lg border border-gray-300 dark:border-dark-600 bg-white dark:bg-dark-700 px-3 py-2 text-gray-900 dark:text-gray-100 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-400/20 disabled:opacity-50"
            aria-label="Timezone selection"
          >
            <option value="UTC">UTC</option>
            <option value="America/New_York">Eastern Time</option>
            <option value="America/Chicago">Central Time</option>
            <option value="America/Denver">Mountain Time</option>
            <option value="America/Los_Angeles">Pacific Time</option>
            <option value="Europe/London">London</option>
            <option value="Europe/Paris">Paris</option>
            <option value="Asia/Tokyo">Tokyo</option>
            <option value="Asia/Kolkata">India Standard Time</option>
            <option value="Australia/Sydney">Sydney</option>
          </select>
        </div>

        {/* Save Button */}
        <div className="pt-4 border-t border-gray-200 dark:border-dark-600">
          <button
            onClick={handleSave}
            disabled={saving || !settings.email_notifications_enabled}
            className="flex items-center px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:ring-offset-2 dark:focus:ring-offset-dark-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Save className="h-4 w-4 mr-2" />
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotificationSettings;