import { Link } from 'react-router-dom';
import Card from '@components/base/card/Card';
import type { BlogPost as BlogPostType } from '@types';
import './BlogPost.css';

interface BlogPostProps {
  post: BlogPostType;
}

const BlogPost = ({ post }: BlogPostProps) => {
  return (
    <Card>
      <article className="blog-post">
        <h3 className="blog-post-title">
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <div className="blog-post-date">
          {new Date(post.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </div>
        <p className="blog-post-excerpt">{post.excerpt}</p>
        {post.tags && post.tags.length > 0 && (
          <div className="blog-post-tags">
            {post.tags.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        )}
      </article>
    </Card>
  );
};

export default BlogPost;
