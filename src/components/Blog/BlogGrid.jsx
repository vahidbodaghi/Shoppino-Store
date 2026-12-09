
import BlogCard from "./BlogCard";

const blogPosts = [
  {
    id: 1,
    title: "How to Choose the Right Laptop",
    slug: "choose-the-right-laptop",
    category: "Buying Guides",
    image: "/public/07_smartwatch_in_lifestyle_context.webp",
    date: "Nov 28, 2026",
    readTime: "5 min read",
    excerpt:
      "A practical guide to finding the perfect laptop for your needs, budget, and everyday tasks.",
  },
  {
    id: 2,
    title: "The Best Accessories for Your Setup",
    slug: "best-accessories-for-your-setup",
    category: "Tips & Tricks",
    image: "/images/blog/desk-setup.jpg",
    date: "Nov 24, 2026",
    readTime: "4 min read",
    excerpt:
      "Discover useful accessories that can improve your workspace and make your daily experience better.",
  },
  {
    id: 3,
    title: "Smart Shopping: What to Look For",
    slug: "smart-shopping-guide",
    category: "Lifestyle",
    image: "/images/blog/smart-shopping.jpg",
    date: "Nov 20, 2026",
    readTime: "6 min read",
    excerpt:
      "Learn how to compare products, check important features, and make smarter purchasing decisions.",
  },
  {
    id: 4,
    title: "Understanding the Latest Tech Trends",
    slug: "latest-tech-trends",
    category: "Tech News",
    image: "/images/blog/tech-trends.jpg",
    date: "Nov 17, 2026",
    readTime: "7 min read",
    excerpt:
      "Explore some of the latest technology trends and understand how they affect everyday products.",
  },
  {
    id: 5,
    title: "Are Premium Headphones Worth It?",
    slug: "premium-headphones-review",
    category: "Product Reviews",
    image: "/images/blog/headphones-review.jpg",
    date: "Nov 12, 2026",
    readTime: "5 min read",
    excerpt:
      "A closer look at sound quality, comfort, and features to help you choose your next headphones.",
  },
  {
    id: 6,
    title: "Simple Tips to Keep Your Devices Safe",
    slug: "keep-your-devices-safe",
    category: "Tips & Tricks",
    image: "/images/blog/device-care.jpg",
    date: "Nov 8, 2026",
    readTime: "3 min read",
    excerpt:
      "Follow these simple habits to protect your devices and keep them working smoothly for longer.",
  },
];

function BlogGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {blogPosts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
}

export default BlogGrid;
