import { useParams, Link } from 'react-router-dom';
import BaseLayout from '@components/base/base-layout/BaseLayout';
import { blogPosts } from '@data/blogPosts';
import './PostDetail.css';

const PostDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <BaseLayout>
        <div className="post-not-found">
          <h1>Post not found</h1>
          <p>
            The post you&rsquo;re looking for doesn&rsquo;t exist.{' '}
            <Link to="/blog">Browse all posts &rarr;</Link>
          </p>
        </div>
      </BaseLayout>
    );
  }

  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <BaseLayout>
      <article className="post-detail">
        <header className="post-header">
          <Link to="/blog" className="post-back">&larr; All posts</Link>
          <h1 className="post-title">{post.title}</h1>
          <time className="post-date" dateTime={post.date}>
            {formattedDate}
          </time>
          {post.tags && post.tags.length > 0 && (
            <div className="post-tags">
              {post.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          )}
        </header>

        <div className="post-body">
          <p>{post.content}</p>
        </div>

        <footer className="post-footer">
          <Link to="/blog">&larr; Back to all posts</Link>
        </footer>
      </article>
    </BaseLayout>
  );
};

export default PostDetail;
