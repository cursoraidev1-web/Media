'use client';

import { useEffect, useState } from 'react';
import { Card, Badge } from '@repo/ui';
import { getComments, approveComment, rejectComment } from '@/lib/api';

export default function CommentsPage() {
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('PENDING');

  const loadComments = () => {
    setLoading(true);
    getComments({ status: filter })
      .then((data) => setComments(data.data || []))
      .catch((error) => console.error('Failed to load comments:', error))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadComments();
  }, [filter]);

  const handleApprove = async (id: string) => {
    try {
      await approveComment(id);
      loadComments();
    } catch (error) {
      alert('Failed to approve comment');
    }
  };

  const handleReject = async (id: string) => {
    try {
      await rejectComment(id);
      loadComments();
    } catch (error) {
      alert('Failed to reject comment');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        {['PENDING', 'APPROVED', 'REJECTED'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded ${
              filter === status
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      <Card>
        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : comments.length === 0 ? (
          <div className="text-center py-12 text-gray-500">No comments found</div>
        ) : (
          <div className="space-y-6">
            {comments.map((comment) => (
              <div key={comment.id} className="border-b pb-6 last:border-0">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold">{comment.userName}</p>
                    <p className="text-sm text-gray-500">{comment.userEmail}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(comment.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <Badge
                    variant={
                      comment.status === 'APPROVED'
                        ? 'success'
                        : comment.status === 'REJECTED'
                        ? 'danger'
                        : 'warning'
                    }
                  >
                    {comment.status}
                  </Badge>
                </div>

                <p className="text-gray-700 mb-3">{comment.body}</p>

                <div className="text-sm text-gray-600 mb-3">
                  On article:{' '}
                  <span className="font-medium">{comment.article?.title || 'Unknown'}</span>
                </div>

                {comment.status === 'PENDING' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleApprove(comment.id)}
                      className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(comment.id)}
                      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
