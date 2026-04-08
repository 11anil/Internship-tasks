import { useState, useEffect } from 'react';
import axios from 'axios';
import { MessageCircle, ChevronDown, ChevronUp } from 'lucide-react';

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState({});
  const [loading, setLoading] = useState(true);
  const [expandedPostId, setExpandedPostId] = useState(null);
  const [loadingComments, setLoadingComments] = useState(false);
  const [visibleCount, setVisibleCount] = useState(10);
  const [visibleCommentsCount, setVisibleCommentsCount] = useState({});

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
        setPosts(response.data.slice(0, 100));
      } catch (error) {
        console.error("Error fetching posts", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const handlePostClick = async (postId) => {
    if (expandedPostId === postId) {
      setExpandedPostId(null);
      return;
    }

    setExpandedPostId(postId);

    if (!comments[postId]) {
      setLoadingComments(true);
      try {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`);
        setComments(prev => ({ ...prev, [postId]: response.data }));
      } catch (error) {
        console.error("Error fetching comments", error);
      } finally {
        setLoadingComments(false);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <section className="bg-transparent py-16 transition-colors duration-300">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Community Discussions
          </h2>
          <p className="mt-4 text-lg text-text-secondary">
            Join the conversation and read what others are saying.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {posts.slice(0, visibleCount).map(post => (
            <div 
              key={post.id} 
              className="group overflow-hidden rounded-2xl border border-border-primary bg-bg-card shadow-sm transition-all hover:border-blue-200 dark:hover:border-blue-500 hover:shadow-md"
            >
              <div 
                className="cursor-pointer p-6 sm:p-8"
                onClick={() => handlePostClick(post.id)}
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold capitalize leading-tight text-text-primary transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {post.title}
                  </h3>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bg-secondary text-text-secondary group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {expandedPostId === post.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </div>
                <p className="mt-3 text-text-secondary line-clamp-3">
                  {post.body}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-border-primary pt-4 text-sm font-semibold text-blue-600 dark:text-blue-400">
                  <div className="flex items-center gap-2">
                    <MessageCircle size={18} className={expandedPostId === post.id ? "fill-blue-100 dark:fill-blue-900/40" : ""} />
                    {comments[post.id] ? `${comments[post.id].length} Comments` : 'View Comments'}
                  </div>
                </div>
              </div>
              
              {/* Dynamic Comments Section */}
              {expandedPostId === post.id && (
                <div className="bg-bg-secondary/50 px-6 pb-6 pt-2 sm:px-8 sm:pb-8">
                  {loadingComments && !comments[post.id] ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="h-6 w-6 animate-spin rounded-full border-3 border-blue-600 border-t-transparent"></div>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-5 pt-4">
                      {comments[post.id]?.length > 0 ? (
                        <>
                          {comments[post.id].slice(0, visibleCommentsCount[post.id] || 10).map((comment, index) => (
                            <div 
                              key={comment.id} 
                              className="relative rounded-2xl bg-bg-card p-5 shadow-sm border border-border-primary"
                            >
                              <div className="flex items-center gap-3 mb-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900 text-blue-700 dark:text-blue-300 font-bold uppercase">
                                  {comment.email.charAt(0)}
                                </div>
                                <div className="overflow-hidden">
                                  <h4 className="text-sm font-bold text-text-primary line-clamp-1">{comment.name}</h4>
                                  <p className="text-xs font-medium text-text-secondary lowercase truncate">{comment.email}</p>
                                </div>
                              </div>
                              <p className="text-text-primary text-sm leading-relaxed sm:ml-13">
                                {comment.body}
                              </p>
                            </div>
                          ))}
                          
                          {(visibleCommentsCount[post.id] || 10) < comments[post.id].length && (
                            <div className="flex justify-center mt-2">
                              <button
                                onClick={() => setVisibleCommentsCount(prev => ({ ...prev, [post.id]: (prev[post.id] || 10) + 10 }))}
                                className="rounded-full bg-blue-50 dark:bg-blue-900/20 px-5 py-2.5 text-sm font-semibold text-blue-600 dark:text-blue-400 transition-all hover:bg-blue-100 dark:hover:bg-blue-900/40 hover:shadow-sm focus:outline-none"
                              >
                                Load More Comments
                              </button>
                            </div>
                          )}
                        </>
                      ) : (
                        <p className="text-center text-text-secondary py-4">No comments available.</p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {visibleCount < posts.length && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setVisibleCount(prev => prev + 10)}
              className="rounded-full bg-bg-card px-8 py-3.5 text-sm font-bold text-blue-600 dark:text-blue-400 shadow-sm border border-border-primary transition-all hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-bg-secondary hover:shadow-md focus:outline-none focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/20"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Posts;
