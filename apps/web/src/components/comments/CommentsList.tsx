import { getComments } from '@/lib/api';

export async function CommentsList({ articleId }: { articleId: string }) {
  const comments = await getComments(articleId);

  if (!comments || comments.length === 0) {
    return <p className="text-gray-500 text-center py-8">No comments yet. Be the first to comment!</p>;
  }

  return (
    <div className="space-y-6 mt-8">
      {comments.map((comment: any) => (
        <div key={comment.id} className="border-b pb-6 last:border-0">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
              {comment.userName[0].toUpperCase()}
            </div>
            <div>
              <p className="font-semibold">{comment.userName}</p>
              <p className="text-xs text-gray-500">
                {new Date(comment.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
          <p className="text-gray-700 ml-13">{comment.body}</p>
        </div>
      ))}
    </div>
  );
}
