
import { Link } from "react-router";
import footerLinks from "../../../Data/footerLinks";

function FooterLinks() {
  const sections = [
    {
      title: "Shop",
      links: footerLinks.shop,
    },
    {
      title: "Company",
      links: footerLinks.company,
    },
    {
      title: "Support",
      links: footerLinks.support,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
      {sections.map((section) => (
        <div key={section.title}>
          <h3 className="mb-4 text-sm font-semibold text-white">
            {section.title}
          </h3>

          <ul className="flex flex-col gap-3">
            {section.links.map((link) => (
              <li key={link.title}>
                <Link
                  to={link.path}
                  className="text-sm text-white/70 transition hover:text-[#a6f7e2]"
                >
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default FooterLinks;
