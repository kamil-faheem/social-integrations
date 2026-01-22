# Instagram Posts Table - User Guide

## ✅ Feature Implemented

**Instagram Posts Table with Pagination** is now live!

---

## 🎯 Features

### 1. **Comprehensive Post Display**
Each post shows:
- ✅ Creator profile picture (with verified badge if applicable)
- ✅ Creator full name and username
- ✅ Follower count
- ✅ Post preview (thumbnail with video indicator)
- ✅ Media type (Photo/Video/Carousel)
- ✅ Post caption/content
- ✅ Search source (hashtag or username)
- ✅ Date and time
- ✅ Engagement metrics (likes, comments, views)
- ✅ Direct link to Instagram post

### 2. **Smart Pagination**
- ✅ Shows **10 posts per page** by default
- ✅ Only **1 page displayed initially** (as requested)
- ✅ Previous/Next buttons
- ✅ Direct page number navigation
- ✅ Smart page number display (shows nearby pages + first/last)
- ✅ Shows total count (e.g., "Showing 1 to 10 of 45 posts")
- ✅ Smooth scroll to top when changing pages

### 3. **Search Functionality**
- ✅ Search by any keyword
- ✅ Automatically searches both:
  - Hashtag results (#keyword)
  - User/mention results (@username)
- ✅ Shows combined results from both sources
- ✅ Displays search source for each post

### 4. **Beautiful UI**
- ✅ Modern, clean design
- ✅ Dark mode support
- ✅ Responsive (works on all screen sizes)
- ✅ Hover effects on rows
- ✅ Icon indicators for engagement
- ✅ Verified badge for verified accounts
- ✅ Video play icon on video posts

---

## 🚀 How to Use

### Step 1: Start the Servers

**Backend (Terminal 1):**
```bash
cd backend
npm run dev
```
Server runs on: http://localhost:4000

**Frontend (Terminal 2):**
```bash
cd client
npm run dev
```
Client runs on: http://localhost:3000

### Step 2: Access the Application

Open your browser and go to:
```
http://localhost:3000
```

### Step 3: Search for Posts

1. **Enter a keyword** in the search box
   - Examples: `travel`, `avneetkaur_13`, `nature`, `food`
   - No need to add # or @ symbols (works with or without)

2. **Click "Fetch Posts"** or press Enter

3. **Wait for results** (may take a few seconds)
   - Status message will show: "Fetching posts from Instagram..."
   - Success message shows total posts found

4. **Browse the table**
   - First 10 posts displayed automatically
   - Scroll down to see pagination controls

5. **Navigate pages** (if more than 10 posts)
   - Use "Previous" / "Next" buttons
   - Click page numbers to jump directly
   - Shows nearby pages and ellipsis (...) for far pages

---

## 📊 Table Columns

| Column | Description |
|--------|-------------|
| **Profile** | Creator's profile picture with verified badge |
| **Creator Name** | Full name, username, follower count |
| **Post Preview** | Thumbnail image (with video icon if applicable) |
| **Content** | Post caption and search source |
| **Date/Time** | When the post was created |
| **Engagement** | Likes, comments, views (with icons) |
| **Actions** | Link to view post on Instagram |

---

## 🎨 UI Features

### Icons & Indicators
- ❤️ **Red Heart** - Likes
- 💬 **Blue Comment** - Comments  
- 👁️ **Green Eye** - Views (for videos)
- ▶️ **Play Button** - Video indicator
- ✓ **Blue Checkmark** - Verified account

### Responsive Design
- Desktop: Full table with all columns
- Tablet: Optimized spacing
- Mobile: Horizontal scroll for full data

### Dark Mode
- Automatically follows system preference
- Toggle in your browser/OS settings

---

## 📈 Pagination Details

### Default Behavior
- **Posts per page**: 10
- **Initial view**: Page 1 only
- **Total pages**: Calculated automatically based on results

### Navigation
```
[Previous] [1] [2] [3] ... [10] [Next]
     ↓      ↓   ↓   ↓        ↓      ↓
  Go back  Page Page Page  Last  Go forward
          numbers to jump   page
```

### Page Number Display Logic
- Always shows: First page, Last page, Current page
- Shows: 1 page before and after current page
- Uses "..." for gaps

**Examples:**
- If on page 1: `[Previous] [1] [2] [3] ... [10] [Next]`
- If on page 5: `[Previous] [1] ... [4] [5] [6] ... [10] [Next]`
- If on page 10: `[Previous] [1] ... [8] [9] [10] [Next]`

---

## ⚡ Performance

| Action | Expected Time |
|--------|---------------|
| Initial page load | < 1 second |
| Fetch posts (backend ready) | 2-5 seconds |
| Fetch posts (fresh login) | 5-10 seconds |
| Page navigation | Instant |
| Scroll to top | Smooth animation |

---

## 🔧 Configuration

### Change Posts Per Page
In `app/page.tsx`, modify:
```typescript
const POSTS_PER_PAGE = 10; // Change to 20, 50, etc.
```

### Change API URL
In `.env.local` (create if doesn't exist):
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

---

## 🎯 Example Searches

### Popular Hashtags
- `travel` - Travel posts
- `food` - Food posts
- `nature` - Nature posts
- `fitness` - Fitness posts

### Specific Keywords
- `avneetkaur_13` - Posts from/about Avneet Kaur
- `coding` - Coding-related posts
- `photography` - Photography posts

### Tips
- Use specific keywords for better results
- Generic keywords may return many posts
- Check both hashtag and user results

---

## 📱 Sample Screenshots (What You'll See)

### Empty State
```
╔════════════════════════════════════════╗
║  🔍  No posts yet                      ║
║  Enter a keyword and click             ║
║  "Fetch Posts" to load posts           ║
╚════════════════════════════════════════╝
```

### Loading State
```
✓ Fetching posts from Instagram...
```

### Success State
```
✓ Fetched 45 posts (30 from hashtag, 15 from user)

╔═══════════════════════════════════════╗
║  Table with 10 posts...               ║
╚═══════════════════════════════════════╝

Showing 1 to 10 of 45 posts
[Previous] [1] [2] [3] [4] [5] [Next]
```

---

## 🐛 Troubleshooting

### No Posts Found
- Check if Instagram challenge is resolved (see backend `FIX_CHALLENGE.md`)
- Try a different keyword
- Check backend server is running
- Check backend logs for errors

### Posts Not Displaying
- Check browser console for errors (F12)
- Verify API URL is correct
- Check network tab for API response

### Pagination Not Working
- Refresh the page
- Check if posts were fetched successfully
- Verify posts.length > POSTS_PER_PAGE

### Images Not Loading
- Instagram may require authentication for some images
- Profile pictures use fallback avatars if unavailable
- Post thumbnails may be blocked by CORS

---

## ✨ Advanced Features

### Auto-Scroll
When you change pages, the page automatically scrolls to the top smoothly.

### Smart Loading
- Shows loading indicator while fetching
- Prevents multiple simultaneous requests
- Resets to page 1 on new search

### Error Handling
- Network errors shown in red banner
- API errors displayed with helpful messages
- Empty state for no results

---

## 🎊 Summary

**Status**: ✅ **FULLY FUNCTIONAL**

**What's Working:**
- ✅ Fetch posts from Instagram API
- ✅ Display in beautiful, responsive table
- ✅ Show all post data (creator, content, engagement)
- ✅ Pagination with 10 posts per page
- ✅ Show only 1 page by default
- ✅ Previous/Next navigation
- ✅ Direct page number navigation
- ✅ Dark mode support
- ✅ Mobile responsive
- ✅ Real-time status updates

**Your Requirements:**
1. ✅ After fetching post, populate in table
2. ✅ Add pagination below the table
3. ✅ Show only 1 page by default

**All requirements met!** 🚀

---

## 📞 Need Help?

Check these files for more info:
- Backend API: `backend/README.md`
- Fix Instagram issues: `backend/FIX_CHALLENGE.md`
- Quick start: `backend/QUICK_START.md`

**Enjoy your Instagram Posts Table!** 🎉
