'use client';

import { Card } from '@repo/ui';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-xl font-bold mb-4">Settings</h2>
        <p className="text-gray-600">Site settings and configuration options</p>
        <div className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Site Name</label>
            <input
              type="text"
              defaultValue="Nigerian News Platform"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Site Description</label>
            <textarea
              defaultValue="Your trusted source for news from Nigeria"
              rows={3}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Save Settings
          </button>
        </div>
      </Card>
    </div>
  );
}
