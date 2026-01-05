import { init } from '@instantdb/react';
import { v4 as uuidv4 } from 'uuid';

const appId = import.meta.env.VITE_INSTANTDB_ID;

if (!appId) {
  console.error('VITE_INSTANTDB_ID is not set in .env');
}

export const db = init({
  appId: appId,
});

//  Add reaction + feed atomically
export const addReaction = async (imageId, emoji, userId, userName) => {
  try {
    const reactionId = uuidv4();
    const feedId = uuidv4();
    
    await db.transact(
      db.tx.reactions[reactionId].update({
        imageId: imageId,
        emoji: emoji,
        userId: userId,
        userName: userName,
        timestamp: new Date().toISOString(),
      }),
      db.tx.feed[feedId].update({
        type: 'reaction',
        imageId: imageId,
        userId: userId,
        userName: userName,
        emoji: emoji,
        timestamp: new Date().toISOString(),
      })
    );
    console.log(' Reaction added successfully');
  } catch (error) {
    console.error(' Error adding reaction:', error);
    throw error;
  }
};

// Add comment + feed atomically
export const addComment = async (imageId, text, userId, userName) => {
  try {
    const commentId = uuidv4();
    const feedId = uuidv4();
    
    await db.transact(
      db.tx.comments[commentId].update({
        imageId: imageId,
        text: text,
        userId: userId,
        userName: userName,
        timestamp: new Date().toISOString(),
      }),
      db.tx.feed[feedId].update({
        type: 'comment',
        imageId: imageId,
        userId: userId,
        userName: userName,
        text: text,
        timestamp: new Date().toISOString(),
      })
    );
    console.log(' Comment added successfully');
  } catch (error) {
    console.error(' Error adding comment:', error);
    throw error;
  }
};

//  Query reactions by imageId (no where clause)
export const useReactionsForImage = (imageId) => {
  //console.log(' Fetching reactions for imageId:', imageId);
  
  const { isLoading, error, data } = db.useQuery({
    reactions: {},  // Get ALL reactions first
  });
  
  //  Filter by imageId in React
  const reactions = data?.reactions 
    ? Object.values(data.reactions).filter(r => r.imageId === imageId)
    : [];
    
  // console.log(' Reactions found:', reactions.length, reactions);
  
  return { reactions, isLoading, error };
};

//  Query comments by imageId (no where clause)
export const useCommentsForImage = (imageId) => {
 // console.log(' Fetching comments for imageId:', imageId);
  
  const { isLoading, error, data } = db.useQuery({
    comments: {},  // Get ALL comments first
  });
  
  //  Filter by imageId in React
  const comments = data?.comments 
    ? Object.values(data.comments).filter(c => c.imageId === imageId)
    : [];
    
  // console.log('📊 Comments found:', comments.length, comments);
  
  return { comments, isLoading, error };
};

// Hook to get all feed items
export const useFeedItems = () => {
  const { isLoading, error, data } = db.useQuery({
    feed: {},
  });
  
  const feed = data?.feed ? Object.values(data.feed).reverse() : [];
  return { feed, isLoading, error };
};

export default db;