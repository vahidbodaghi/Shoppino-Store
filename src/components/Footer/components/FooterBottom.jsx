import { Link } from "react-router";

function FooterBottom() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="border-t border-white/10">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-gray-400">
          © {currentYear} Shoppino. All rights reserved.
        </p>
        <a
          href="https://github.com/vahidbodaghi"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-gray-400 transition hover:text-[#a6f7e2]"
        >
          Built pixel by pixel by Vahid Bodaghi ❤️
        </a>

        <div className="flex items-center gap-6 text-sm">
          <Link
            to="/"
            className="text-gray-400 transition hover:text-[#a6f7e2]"
          >
            Privacy Policy
          </Link>

          <Link
            to="/"
            className="text-gray-400 transition hover:text-[#a6f7e2]"
          >
            Terms of Service
          </Link>
        </div>
      </div>
    </div>
  );
}

export default FooterBottom;
