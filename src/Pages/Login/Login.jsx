
import { useState } from "react";
import { FiPhone, FiArrowRight } from "react-icons/fi";

function LoginPage() {
  const [phone, setPhone] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("Phone number:", phone);
  };

  return (
    <main className="flex min-h-[calc(100vh-160px)] items-center justify-center px-4 py-12 sm:px-6">
      <section className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#6425ff]/10 text-2xl font-bold text-[#6425ff]">
            S
          </div>

          <h1 className="mt-6 text-3xl font-bold text-gray-900">
            Welcome to Shoppino
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Sign in or create an account with your phone number.
          </p>
        </div>

        {/* Phone Form */}
        <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-lg shadow-gray-100/70 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Phone Number
              </label>

              <div className="relative">
                <FiPhone
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="+1 555 000 0000"
                  required
                  className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-[#6425ff] focus:ring-2 focus:ring-[#6425ff]/10"
                />
              </div>

              <p className="mt-2 text-xs leading-5 text-gray-400">
                We'll send you a verification code to confirm your number.
              </p>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#6425ff] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#5219df]"
            >
              Continue
              <FiArrowRight size={17} />
            </button>
          </form>

          <div className="mt-6 rounded-xl bg-gray-50 p-4">
            <p className="text-center text-xs leading-5 text-gray-500">
              New to Shoppino? No problem. Your account will be
              created automatically if your number isn't registered.
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-xs leading-5 text-gray-400">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </section>
    </main>
  );
}

export default LoginPage;
