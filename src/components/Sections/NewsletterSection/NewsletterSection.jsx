
import NewsletterContent from "./components/NewsletterContent";
import NewsletterForm from "./components/NewsletterForm";
import newsletterConfig from "../../../Data/newsletterConfig";

function NewsletterSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-[#6425ff] px-6 py-10 sm:px-10 sm:py-14 lg:px-16">
        {/* Decorative Background */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#a6f7e2]/20 blur-3xl" />

        <div className="relative z-10 flex flex-col items-center justify-between gap-8 lg:flex-row">
          <NewsletterContent config={newsletterConfig} />
          <NewsletterForm config={newsletterConfig} />
        </div>
      </div>
    </section>
  );
}

export default NewsletterSection;
