import BlogCategories from "../../components/Blog/BlogCategories";

import Pagination from "../../components/Ui/Pagination";
import SectionHeader from "../../components/Ui/SectionTitle";

import blogPosts from "../../Data/blogPosts";
import Card from "../../components/Ui/Card";

function Blog() {
  return (
    <main className="mx-auto min-h-screen max-w-360 px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="The Shoppino Journal"
        title="Our Blog"
        description="Discover useful guides, product insights, and the latest trends to help you shop smarter."
      />

      <div className="mt-10">
        <BlogCategories />

        <div className="mt-8">
          <Pagination
            name="blog"
            data={blogPosts}
            itemsPerPage={8}
            renderItem={(post) => (
              <Card
                key={post.id}
                to={`/blog/${post.id}`}
                image={post.image}
                imageAlt={post.title}
                category={post.category}
                title={post.title}
                description={post.excerpt}
                imageClassName="object-cover"
              >
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>{post.author}</span>
                  <span>{post.date}</span>
                </div>
              </Card>
            )}
          />
        </div>
      </div>
    </main>
  );
}

export default Blog;
