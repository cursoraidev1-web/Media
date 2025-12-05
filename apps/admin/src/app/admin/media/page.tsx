'use client';

import { Card } from '@repo/ui';

export default function MediaPage() {
  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-xl font-bold mb-4">Media Library</h2>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
          <div className="text-gray-400 mb-4">📤</div>
          <p className="text-gray-600 mb-2">Upload images and media files</p>
          <p className="text-sm text-gray-500">Feature coming soon</p>
        </div>
      </Card>
    </div>
  );
}
