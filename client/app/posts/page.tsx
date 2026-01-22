'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

// API response type matching actual backend response
interface Creator {
  userId: number | string;
  username: string;
  fullName: string;
  profilePicUrl: string;
  isVerified: boolean;
  isPrivate: boolean;
  followerCount: number;
  followingCount: number;
}

interface Content {
  caption: string;
  mediaType: string;
  displayUrl: string;
  thumbnailUrl: string;
  isVideo: boolean;
  videoUrl: string | null;
  carouselMedia: number;
}

interface Engagement {
  likes: number;
  comments: number;
  views: number | null;
  hasLiked: boolean;
}

interface PostData {
  postId: string;
  shortcode: string;
  content: Content;
  creator: Creator;
  timestamp: number;
  date: string;
  dateFormatted: string;
  engagement: Engagement;
  permalink: string;
  dimensions: {
    width: number;
    height: number;
  };
  searchInfo: {
    searchType: string;
    searchTerm: string;
  };
  location: any;
}

interface ApiResponse {
  success: boolean;
  data: {
    keyword: string;
    totalPosts: number;
    hashtagResults: {
      count: number;
      posts: PostData[];
    };
    mentionResults: {
      count: number;
      posts: PostData[];
    };
    allPosts: PostData[];
  };
  message: string;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export default function PostsPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<PostData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [keyword, setKeyword] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);

  // #region agent log
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    const currentPath = typeof window !== 'undefined' ? window.location.pathname : 'N/A';
    fetch('http://127.0.0.1:7243/ingest/6a0239b6-e5a4-46e9-92ec-996b1b89d102',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'app/posts/page.tsx:mount',message:'Posts page mounted',data:{pathname:currentPath,isAuthenticated,willRedirect:isAuthenticated!=='true'},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'B'})}).catch(()=>{});
  }, []);
  // #endregion

  // Check authentication on mount - IMMEDIATE redirect before rendering
  // ALWAYS redirect to root (/) - login page is the start page
  // Users should only access /posts after successful login from root page
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    const currentUrl = typeof window !== 'undefined' ? window.location.href : 'N/A';
    const hasValidSession = sessionStorage.getItem('loginSuccess');
    console.log('[DEBUG] Posts page - checking access IMMEDIATELY', { isAuthenticated, hasValidSession, url: currentUrl });
    
    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/6a0239b6-e5a4-46e9-92ec-996b1b89d102',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'app/posts/page.tsx:authCheck',message:'Auth check executed IMMEDIATE',data:{isAuthenticated,hasValidSession,currentUrl},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'C'})}).catch(()=>{});
    // #endregion
    
    // Always redirect to root - login page is the start page
    // Only allow access if coming from successful login (hasValidSession)
    if (isAuthenticated !== 'true' || !hasValidSession) {
      console.log('[DEBUG] IMMEDIATE redirect to root - login page is start page', { isAuthenticated, hasValidSession });
      // #region agent log
      fetch('http://127.0.0.1:7243/ingest/6a0239b6-e5a4-46e9-92ec-996b1b89d102',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'app/posts/page.tsx:redirect',message:'IMMEDIATE redirect to root',data:{reason:'loginPageIsStartPage',isAuthenticated,hasValidSession},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'D'})}).catch(()=>{});
      // #endregion
      // Use window.location for immediate redirect (no React render delay)
      if (typeof window !== 'undefined') {
        window.location.href = '/';
      }
      return;
    } else {
      console.log('[DEBUG] Access granted - valid session from login', { hasValidSession });
      setIsAuthorized(true);
      // #region agent log
      fetch('http://127.0.0.1:7243/ingest/6a0239b6-e5a4-46e9-92ec-996b1b89d102',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'app/posts/page.tsx:stay',message:'Access granted - staying on posts',data:{reason:'validSessionFromLogin'},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'E'})}).catch(()=>{});
      // #endregion
    }
  }, [router]);

  // Don't render anything until authorized (prevents flash of posts page)
  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-foreground mx-auto"></div>
          <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('username');
    router.push('/');
  };

  const fetchPosts = async () => {
    if (!keyword.trim()) {
      setError('Please enter a keyword');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/instagram/search?keyword=${encodeURIComponent(keyword.trim())}`
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || errorData.message || 'Failed to fetch posts');
      }

      const data: ApiResponse = await response.json();
      
      if (data.success && data.data) {
        setPosts(data.data.allPosts);
        if (data.data.totalPosts === 0) {
          setError('No posts found for this keyword');
        }
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      setPosts([]);
      console.error('Error fetching posts:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <h1 className="text-3xl font-bold text-black dark:text-zinc-50">
            Posts Table
          </h1>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto items-end sm:items-center">
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Enter keyword (e.g., travel, avneetkaur_13)"
              className="px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-900 text-black dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-foreground min-w-[300px]"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  fetchPosts();
                }
              }}
            />
            <button
              onClick={fetchPosts}
              disabled={isLoading}
              className="px-6 py-2 bg-foreground text-background rounded-lg font-medium transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {isLoading ? 'Fetching...' : 'Fetch Posts'}
            </button>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-50 border border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap"
            >
              Logout
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
          </div>
        )}

        {posts.length === 0 && !isLoading && !error && (
          <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm p-12 text-center">
            <div className="max-w-md mx-auto">
              <svg className="mx-auto h-12 w-12 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <h3 className="mt-4 text-lg font-medium text-zinc-900 dark:text-zinc-100">No posts yet</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Enter a keyword above and click "Fetch Posts" to load Instagram posts.
              </p>
            </div>
          </div>
        )}

        {isLoading && (
          <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm p-12 text-center">
            <p className="text-zinc-600 dark:text-zinc-400">Loading posts...</p>
          </div>
        )}
        
        {posts.length > 0 && (
          <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-800">
                <thead className="bg-zinc-50 dark:bg-zinc-800">
                  <tr>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider"
                    >
                      Profile
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider"
                    >
                      Creator Name
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider"
                    >
                      Post ID
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider"
                    >
                      Date
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider"
                    >
                      Comment
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-zinc-900 divide-y divide-zinc-200 dark:divide-zinc-800">
                  {posts.map((post) => (
                    <tr
                      key={post.postId}
                      className="hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="relative h-12 w-12 flex-shrink-0">
                            <img
                              src={post.creator.profilePicUrl || (post as any).creator?.profile_pic_url || ''}
                              alt={`${post.creator.username}'s profile`}
                              className="h-12 w-12 rounded-full object-cover"
                              onError={(e) => {
                                // Fallback to post thumbnail image on error
                                const target = e.target as HTMLImageElement;
                                const thumbnailUrl = post.content.thumbnailUrl || post.content.displayUrl;
                                if (thumbnailUrl && thumbnailUrl !== target.src) {
                                  target.src = thumbnailUrl;
                                }
                              }}
                            />
                            {post.creator.isVerified && (
                              <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-0.5">
                                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-black dark:text-zinc-50">
                          {post.creator.fullName || post.creator.username}
                        </div>
                        <div className="text-xs text-zinc-500 dark:text-zinc-400">
                          @{post.creator.username}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-black dark:text-zinc-50">
                          {post.postId}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-zinc-600 dark:text-zinc-400">
                          {new Date(post.timestamp * 1000).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
                          {post.content.caption || 'No caption'}
                        </div>
                        {post.permalink && (
                          <a
                            href={post.permalink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-blue-600 dark:text-blue-400 hover:underline mt-1 inline-block"
                          >
                            View on Instagram →
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
