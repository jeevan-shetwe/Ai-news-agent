const Post = require('../models/Post');

// If NEWSAPI_KEY is provided in env, fetch from NewsAPI.org.
// Otherwise, fallback to returning local posts from DB for the requested category.
exports.fetchNews = async (req, res) => {
  const category = req.query.category || 'general';
  const apiKey = process.env.NEWSAPI_KEY;
  try {
    if (apiKey) {
      const url = new URL('https://newsapi.org/v2/top-headlines');
      // map our categories to NewsAPI categories (newsapi supports business, entertainment, general, health, science, sports, technology)
      const supported = ['business','entertainment','general','health','science','sports','technology'];
      const cat = supported.includes(category) ? category : 'general';
      url.searchParams.set('category', cat);
      url.searchParams.set('pageSize', '12');
      url.searchParams.set('country', req.query.country || 'us');
      url.searchParams.set('apiKey', apiKey);

      const resp = await fetch(url.toString());
      if (!resp.ok) return res.status(resp.status).json({ message: 'Error fetching external news' });
      const data = await resp.json();
      // normalize to { title, description, url, source, publishedAt }
      const articles = (data.articles || []).map(a => ({
        title: a.title,
        content: a.description || a.content || '',
        url: a.url,
        source: a.source?.name,
        publishedAt: a.publishedAt,
      }));
      return res.json({ source: 'newsapi', articles });
    }

    // fallback: serve posts from local DB
    const posts = await Post.find({ category }).sort({ createdAt: -1 }).limit(12).populate('author', 'name');
    const articles = posts.map(p => ({ title: p.title, content: p.content, url: null, source: 'local', publishedAt: p.createdAt }));
    return res.json({ source: 'local', articles });
  } catch (err) {
    console.error('externalNews error', err);
    res.status(500).json({ message: 'Server error fetching news' });
  }
};
