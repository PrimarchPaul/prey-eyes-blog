import BlogPost from '@components/blog/BlogPost';
import BaseLayout from '@components/base/base-layout/BaseLayout';
import { blogPosts } from '@data/blogPosts';
import './Blog.css';

const Blog = () => {
  return (
    <BaseLayout>
      <div className="blog-page">
        <h1>Blog</h1>
        <p className="blog-description">
          Random thoughts, tutorials, and things I've been working on.
        </p>
        <div className="blog-posts">
          {blogPosts.map((post) => (
            <BlogPost key={post.id} post={post} />
          ))}
        </div>
      </div>
    </BaseLayout>
  );
};

export default Blog;
