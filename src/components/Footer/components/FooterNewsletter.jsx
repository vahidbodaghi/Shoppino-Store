
import { useState } from "react";
import { FiSend } from "react-icons/fi";

function FooterNewsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.trim()) return;

    console.log("Newsletter email:", email);

    setEmail("");
  };

  return (
    <div className="max-w-sm">
      <h3 className="mb-3 text-sm font-semibold text-white">
        Subscribe to Our Newsletter
      </h3>

      <p className="mb-4 text-sm leading-6 text-white/70">
        Get the latest updates, offers, and exclusive deals.
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 rounded-xl bg-white p-2"
      >
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email"
          required
          className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-gray-700 outline-none placeholder:text-gray-400"
        />

        <button
          type="submit"
          aria-label="Subscribe to newsletter"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#6425ff] text-white transition hover:bg-[#5018df]"
        >
          <FiSend size={18} />
        </button>
      </form>
    </div>
  );
}

export default FooterNewsletter;
