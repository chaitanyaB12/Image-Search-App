import { useUserStore } from '../../store/useUserStore';
import { addReaction } from '../../services/instantdb';

export default function EmojiReactions({ imageId, reactions }) {
  const user = useUserStore((state) => state.user);
  const emojis = ['❤️', '😂', '🔥', '😍', '🤔', '👍', '🎉', '✨'];

  const handleReactionClick = async (emoji) => {
    if (!user) return;
    await addReaction(imageId, emoji, user.id, user.name);
  };

  const reactionCounts = reactions.reduce((acc, r) => {
    if (!acc[r.emoji]) acc[r.emoji] = [];
    acc[r.emoji].push(r);
    return acc;
  }, {});

  return (
    <div className="space-y-3">
      <div className="flex gap-2 flex-wrap">
        {emojis.map((emoji) => (
          <button
            key={emoji}
            onClick={() => handleReactionClick(emoji)}
            className="text-3xl hover:scale-125 transition-transform duration-200"
          >
            {emoji}
          </button>
        ))}
      </div>
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {Object.entries(reactionCounts).map(([emoji, users]) => (
          <div key={emoji} className="bg-gray-100 p-2 rounded text-sm">
            <span className="text-xl mr-2">{emoji}</span>
            <span className="text-gray-700">
              {users.map((u, i) => (
                <span key={u.id}>
                  <strong>{u.userName}</strong>
                  {i < users.length - 1 ? ', ' : ''}
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}