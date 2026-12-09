
import { useParams, Link } from "react-router";
import { FiArrowLeft, FiCalendar, FiUser } from "react-icons/fi";

import blogPosts from "../../Data/blogPosts";

function Article() {
  const { articleID } = useParams();

  const article = blogPosts.find(
    (post) => String(post.id) === articleID
  );

  if (!article) {
    return (
      <main className="mx-auto max-w-360 px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-800">
          Article Not Found
        </h1>

        <Link
          to="/blog"
          className="mt-6 inline-flex items-center gap-2 text-[#6425ff]"
        >
          <FiArrowLeft />
          Back to Blog
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Link
        to="/blog"
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#6425ff]"
      >
        <FiArrowLeft />
        Back to Blog
      </Link>

      <article>
        <span className="text-sm font-semibold text-[#6425ff]">
          {article.category}
        </span>

        <h1 className="mt-3 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
          {article.title}
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-gray-500">
          <span className="flex items-center gap-2">
            <FiUser />
            {article.author}
          </span>

          <span className="flex items-center gap-2">
            <FiCalendar />
            {article.date}
          </span>
        </div>

        <img
          src={article.image}
          alt={article.title}
          className="mt-8 aspect-video w-full rounded-2xl object-cover"
        />

        <div className="prose prose-lg mt-8 max-w-none text-gray-600">
          {article.content}
        </div>
      </article>
    </main>
  );
}

export default Article;
