import { useState } from 'react';
import { useUserStore } from '../../store/useUserStore';
import { addComment } from '../../services/instantdb';

export default function CommentInput({ imageId }) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const user = useUserStore((state) => state.user);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim() || !user) return;

    setLoading(true);
    try {
      await addComment(imageId, text, user.id, user.name);
      setText('');
    } catch (error) {
      console.error('Failed to add comment:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a comment..."
        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        disabled={loading}
      />
      <button
        type="submit"
        disabled={loading || !text.trim()}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 text-sm font-medium"
      >
        {loading ? '...' : 'Post'}
      </button>
    </form>
  );
}