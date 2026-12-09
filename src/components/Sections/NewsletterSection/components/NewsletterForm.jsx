
import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";

function NewsletterForm({ config }) {
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.trim()) return;

    // Newsletter subscription will be connected later.
    console.log("Newsletter email:", email);

    setEmail("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-xl"
    >
      <div className="flex flex-col gap-3 rounded-2xl bg-white p-2 sm:flex-row">
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={config.placeholder}
          required
          className="min-w-0 flex-1 rounded-xl px-4 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400"
        />

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6425ff] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4b16d6]"
        >
          {config.buttonText}
          <FiArrowRight size={17} />
        </button>
      </div>

      <p className="mt-3 px-2 text-xs text-white/70">
        {config.note}
      </p>
    </form>
  );
}

export default NewsletterForm;
