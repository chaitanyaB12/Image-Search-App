import { useState, useCallback, useEffect, useMemo, useRef, lazy, Suspense } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { useUserStore } from '../../store/useUserStore';
import { useCommentsForImage, useReactionsForImage, addComment, addReaction } from '../../services/instantdb';


const EmojiPicker = lazy(() => import('emoji-picker-react'));

export default function ImageModal({ image }) {
  const closeModal = useAppStore((state) => state.closeImageModal);
  const user = useUserStore((state) => state.user);
  const commentInputRef = useRef(null);
  
  const imageId = image.id;
  const { comments: dbComments = [] } = useCommentsForImage(imageId);
  const { reactions: dbReactions = [] } = useReactionsForImage(imageId);
  
  const [optimisticReactions, setOptimisticReactions] = useState([]);
  const [optimisticComments, setOptimisticComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  useEffect(() => {
    setOptimisticReactions([]);
    setOptimisticComments([]);
    setCommentText('');
    setShowEmojiPicker(false);
  }, [imageId]);

  
  const allReactions = useMemo(() => {
    const dbKeys = new Set(dbReactions.map(r => `${r.userId}-${r.emoji}`));
    const uniqueOptimistic = optimisticReactions.filter(r => !dbKeys.has(`${r.userId}-${r.emoji}`));
    return [...uniqueOptimistic, ...dbReactions];
  }, [dbReactions, optimisticReactions]);

  const allComments = useMemo(() => {
    const dbKeys = new Set(dbComments.map(c => `${c.userId}-${c.text}`));
    const uniqueOptimistic = optimisticComments.filter(c => !dbKeys.has(`${c.userId}-${c.text}`));
    return [...uniqueOptimistic, ...dbComments];
  }, [dbComments, optimisticComments]);

  const handleAddReaction = useCallback(async (emoji) => {
    if (!user) return;
    if (dbReactions.some(r => r.userId === user.id && r.emoji === emoji)) {
        setShowEmojiPicker(false);
        return;
    }
    const tempId = crypto.randomUUID();
    setOptimisticReactions(prev => [...prev, { id: tempId, emoji, userName: user.name, userId: user.id }]);
    setShowEmojiPicker(false);
    try { await addReaction(imageId, emoji, user.id, user.name); } 
    catch { setOptimisticReactions(prev => prev.filter(r => r.id !== tempId)); }
  }, [imageId, user, dbReactions]);

  const handleAddComment = useCallback(async (e) => {
    e.preventDefault();
    const text = commentText.trim();
    if (!text || !user || isSubmitting) return;
    const tempId = crypto.randomUUID();
    setIsSubmitting(true);
    setCommentText(''); 
    setOptimisticComments(prev => [...prev, { id: tempId, text, userName: user.name, userId: user.id }]);
    try { await addComment(imageId, text, user.id, user.name); } 
    catch { setOptimisticComments(prev => prev.filter(c => c.id !== tempId)); } 
    finally { setIsSubmitting(false); commentInputRef.current?.focus(); }
  }, [commentText, imageId, user, isSubmitting]);

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4" onClick={closeModal}>
      <div 
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[80vh] flex flex-col relative shadow-2xl overflow-hidden" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button onClick={closeModal} className="absolute top-4 right-4 z-70 w-10 h-10 flex items-center justify-center rounded-full bg-black/10 hover:bg-black/20 text-gray-800 transition-all cursor-pointer">
          <span className="text-xl font-bold">✕</span>
        </button>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {/*Image Section (Centered) */}
          <div className="w-full bg-gray-50 flex items-center justify-center p-4 border-b border-gray-100">
            <img 
              src={image.urls.regular} 
              alt={image.alt_description} 
              className="max-w-full max-h-[45vh] rounded-xl object-contain shadow-md" 
            />
          </div>

          {/*  Interaction Section */}
          <div className="p-6 space-y-6">
            <div>
                <h2 className="text-xl font-black text-gray-900 leading-tight">
                    {image.alt_description || 'Stunning Gallery View'}
                </h2>
                <p className="text-blue-600 font-bold text-xs mt-1">Shared by {image.user.name}</p>
            </div>

            {/* Reactions */}
            <div className="relative border-t border-gray-100 pt-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-700 text-xs uppercase tracking-widest">Reactions</h3>
                <button 
                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                    className="text-[10px] bg-blue-600 text-white px-3 py-1 rounded-full font-black hover:bg-blue-700 transition-all"
                >
                    {showEmojiPicker ? "CLOSE" : "ADD REACTION"}
                </button>
              </div>

              {/*  Suspense Wrapper */}
              {showEmojiPicker && (
                <div className="absolute z-100 bottom-full right-0 mb-2 shadow-2xl border rounded-2xl overflow-hidden bg-white">
                  <Suspense fallback={<div className="p-10 text-xs font-bold text-gray-400">Loading Picker...</div>}>
                    <EmojiPicker 
                      onEmojiClick={(emojiData) => handleAddReaction(emojiData.emoji)}
                      theme="light"
                      width={300}
                      height={350}
                    />
                  </Suspense>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {allReactions.map(r => (
                  <div key={r.id} className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-50 border border-gray-200 rounded-lg">
                    <span className="text-lg">{r.emoji}</span>
                    <span className="text-[9px] font-black text-gray-400 uppercase">{r.userName.split(' ')[0]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Comments List */}
            <div className="border-t border-gray-100 pt-4 pb-20">
              <h3 className="font-bold text-gray-700 text-xs uppercase tracking-widest mb-4">
                Comments ({allComments.length})
              </h3>
              <div className="space-y-4">
                {allComments.map(c => (
                  <div key={c.id} className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 text-[10px] font-black">
                        {c.userName.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1 bg-gray-50 p-3 rounded-2xl rounded-tl-none border border-gray-100">
                        <p className="text-[10px] font-black text-gray-900 mb-0.5">{c.userName}</p>
                        <p className="text-sm text-gray-700">{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/*  BOTTOM: Comment Input */}
        <div className="p-4 bg-white border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
            <form onSubmit={handleAddComment} className="flex gap-2 items-center bg-gray-50 p-1.5 rounded-2xl border border-gray-200 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
                <input 
                    ref={commentInputRef}
                    className="bg-transparent border rounded-xl p-2 flex-1 outline-none text-sm text-gray-800" 
                    value={commentText} 
                    onChange={(e) => setCommentText(e.target.value)} 
                    placeholder="Write a comment..." 
                />
                <button 
                    type="submit" 
                    className="bg-blue-600 text-white px-5 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-800 disabled:bg-gray-300 transition-all active:scale-95"
                >
                    {isSubmitting ? "..." : "POST"}
                </button>
            </form>
        </div>
      </div>
    </div>
  );
}