import CommentInput from './CommentInput';

export default function Comments({ imageId, comments }) {
  const sortedComments = [...comments].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return (
    <div className="space-y-4">
      <CommentInput imageId={imageId} />
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {sortedComments.length === 0 ? (
          <p className="text-gray-500 text-sm">No comments yet. Be the first!</p>
        ) : (
          sortedComments.map((comment) => (
            <div key={comment.id} className="bg-gray-50 p-3 rounded-lg border border-gray-200">
              <div className="flex justify-between items-start mb-1">
                <strong className="text-sm text-gray-800">{comment.userName}</strong>
                <span className="text-xs text-gray-400">
                  {new Date(comment.createdAt).toLocaleTimeString()}
                </span>
              </div>
              <p className="text-sm text-gray-700">{comment.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}