
import { useState } from "react";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiSend,
} from "react-icons/fi";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("Contact form:", formData);
  };

  const contactDetails = [
    {
      icon: FiMail,
      title: "Email Address",
      value: "support@shoppino.com",
      description: "Send us an email anytime",
    },
    {
      icon: FiPhone,
      title: "Phone Number",
      value: "+1 (800) 123-4567",
      description: "Mon - Fri, 9 AM - 6 PM",
    },
    {
      icon: FiMapPin,
      title: "Our Location",
      value: "New York, United States",
      description: "Visit our office",
    },
    {
      icon: FiClock,
      title: "Working Hours",
      value: "Monday - Friday",
      description: "09:00 AM - 06:00 PM",
    },
  ];

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <section className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-semibold text-[#6425ff]">
          Get In Touch
        </span>

        <h1 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
          Contact Us
        </h1>

        <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base">
          Have a question or need help? We're here to make
          your shopping experience better.
        </p>
      </section>

      {/* Contact Content */}
      <section className="mt-14 grid gap-8 lg:grid-cols-3">
        {/* Contact Information */}
        <div className="space-y-4">
          {contactDetails.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 transition-shadow hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#6425ff]/10 text-[#6425ff]">
                  <Icon size={20} />
                </div>

                <div>
                  <h2 className="font-semibold text-gray-900">
                    {item.title}
                  </h2>

                  <p className="mt-1 text-sm font-medium text-gray-700">
                    {item.value}
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact Form */}
        <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8 lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-900">
            Send Us a Message
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Fill out the form below and we'll get back to you.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#6425ff] focus:ring-2 focus:ring-[#6425ff]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#6425ff] focus:ring-2 focus:ring-[#6425ff]/10"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Subject
              </label>

              <input
                id="subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                placeholder="How can we help?"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#6425ff] focus:ring-2 focus:ring-[#6425ff]/10"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Message
              </label>

              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                required
                className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#6425ff] focus:ring-2 focus:ring-[#6425ff]/10"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#6425ff] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#5219df]"
            >
              Send Message
              <FiSend size={16} />
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default ContactPage;
