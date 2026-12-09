
import { Link } from "react-router";
import { FiArrowUpRight, FiClock } from "react-icons/fi";

function BlogCard({ post }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200/60">
      {/* Image */}
      <Link
        to={`/blog/${post.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-gray-100"
      >
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#6425ff] backdrop-blur-sm">
          {post.category}
        </span>
      </Link>

      {/* Content */}
      <div className="p-5 sm:p-6">
        <div className="mb-3 flex items-center gap-2 text-xs text-gray-400">
          <span>{post.date}</span>
          <span className="h-1 w-1 rounded-full bg-gray-300" />
          <span className="flex items-center gap-1">
            <FiClock size={13} />
            {post.readTime}
          </span>
        </div>

        <Link to={`/blog/${post.slug}`}>
          <h2 className="line-clamp-2 text-lg font-bold leading-snug text-gray-900 transition-colors group-hover:text-[#6425ff] sm:text-xl">
            {post.title}
          </h2>
        </Link>

        <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-500">
          {post.excerpt}
        </p>

        <Link
          to={`/blog/${post.slug}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#6425ff]"
        >
          Read Article
          <FiArrowUpRight
            size={16}
            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>
      </div>
    </article>
  );
}

export default BlogCard;
