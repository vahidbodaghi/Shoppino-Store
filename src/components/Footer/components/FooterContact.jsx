
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

function FooterContact() {
  const contactItems = [
    {
      icon: FiMail,
      label: "Email",
      value: "support@shoppino.com",
      href: "mailto:support@shoppino.com",
    },
    {
      icon: FiPhone,
      label: "Phone",
      value: "+1 (800) 123-4567",
      href: "tel:+18001234567",
    },
    {
      icon: FiMapPin,
      label: "Address",
      value: "123 Shopping Street, New York, USA",
      href: null,
    },
  ];

  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold text-white">
        Contact Us
      </h3>

      <ul className="flex flex-col gap-4">
        {contactItems.map((item) => {
          const Icon = item.icon;

          return (
            <li
              key={item.label}
              className="flex items-start gap-3"
            >
              <Icon
                size={18}
                className="mt-0.5 shrink-0 text-[#a6f7e2]"
              />

              <div>
                <p className="mb-1 text-xs text-white/50">
                  {item.label}
                </p>

                {item.href ? (
                  <a
                    href={item.href}
                    className="text-sm text-white/75 transition hover:text-[#a6f7e2]"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-sm leading-6 text-white/75">
                    {item.value}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default FooterContact;
