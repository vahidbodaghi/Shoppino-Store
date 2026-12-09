
import FooterLogo from "./components/FooterLogo";
import FooterLinks from "./components/FooterLinks";
import FooterNewsletter from "./components/FooterNewsletter";
import FooterContact from "./components/FooterContact";
import FooterBottom from "./components/FooterBottom";

function Footer() {
  return (
    <footer className="bg-[#1f1b2e] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <FooterLogo />
          </div>

          {/* Navigation Links */}
          <div>
            <FooterLinks />
          </div>

          {/* Contact Information */}
          <div>
            <FooterContact />
          </div>

          {/* Newsletter */}
          <div>
            <FooterNewsletter />
          </div>
        </div>
      </div>

      {/* Copyright and Legal Links */}
      <FooterBottom />
    </footer>
  );
}

export default Footer;
