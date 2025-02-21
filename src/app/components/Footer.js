import React from "react";

const Footer = () => {
  return (
    <footer className="w-full px-8 py-12 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8">
        {/* First Column - Better Services (Wider) */}
        <div className="col-span-5">
          <div className="space-y-5 font-normal">
            <div>
              <h2 className="text-[#017848] font-bold text-4xl mb-2">Better</h2>
              <p className="text-gray-700">
                Better is a family of companies serving all your homeownership
                needs.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-2xl mb-1">
                <span className="text-[#017848]">Better</span>
                <span className="text-[#afb3af] font-normal"> Mortgage</span>
              </h3>
              <p className="text-gray-700">
                We can't wait to say "Welcome home." Apply 100% online, with
                expert customer support.
              </p>
            </div>

            <div>
              <h3 className=" text-2xl font-bold mb-1">
                <span className="text-[#017848]">Better</span>
                <span className="text-[#afb3af] font-normal"> Real Estate</span>
              </h3>
              <p className="text-gray-700">
                Connect with a local Better Real Estate Partner Agent to find
                out all the ways you can save.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-1">
                <span className="text-[#017848]">Better</span>
                <span className="text-[#afb3af] font-normal"> Inspect</span>
              </h3>
              <p className="text-gray-700">
                Shop, bundle, and save on insurance coverage for home, auto,
                life, and more.
              </p>
            </div>

            <div>
              <h3 className=" text-2xl font-bold mb-1">
                <span className="text-[#017848]">Better</span>
                <span className="text-[#afb3af] font-normal"> Cover</span>
              </h3>
              <p className="text-gray-700">
                Get free repair estimates, 24-hour turnarounds on reports, and
                rest easy with our 100-day inspection guarantee.
              </p>
            </div>

            <div>
              <h3 className=" text-2xl font-bold mb-1">
                <span className="text-[#017848]">Better</span>
                <span className="text-[#afb3af] font-normal">
                  {" "}
                  Settlement Services
                </span>
              </h3>
              <p className="text-gray-700">
                Get transparent rates when you shop for title insurance all in
                one convenient place.
              </p>
            </div>
          </div>
        </div>

        {/* Second Column - Resources */}
        <div className="col-span-3">
          <h3 className="font-bold text-gray-800 mb-4">Resources</h3>
          <ul className="space-y-3">
            {[
              "Home affordability calculator",
              "Mortgage calculator",
              "Free mortgage calculator",
              "Mortgage calculator with taxes",
              "Mortgage calculator with PMI",
              "Rent vs buy calculator",
              "HELOC payment calculator",
              "HELOC vs cash-out refinance calculator",
              "Buy a home",
              "Sell a home",
              "Get home inspection",
            ].map((item, index) => (
              <li key={index}>
                <a
                  href="#"
                  className="relative text-gray-700 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-green-600 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Third Column - Company */}
        <div className="col-span-2">
          <h3 className="font-bold text-gray-800 mb-4">Company</h3>
          <ul className="space-y-3">
            <li>
              <a href="#" className="text-gray-700 hover:text-green-600">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-700 hover:text-green-600">
                Careers
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-700 hover:text-green-600">
                Media
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-700 hover:text-green-600">
                Partner With Us
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-700 hover:text-green-600">
                Learning center
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-700 hover:text-green-600">
                FAQs
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-700 hover:text-green-600">
                Investor Relations
              </a>
            </li>
          </ul>
        </div>

        {/* Fourth Column - Contact & Legal */}
        <div className="col-span-2">
          <div className="mb-8">
            <h3 className="font-bold text-gray-800 mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:hello@better.com"
                  className="text-gray-700 hover:text-green-600"
                >
                  hello@better.com
                </a>
              </li>
              <li>
                <a
                  href="tel:415-523-8837"
                  className="text-gray-700 hover:text-green-600"
                >
                  415-523-8837
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 hover:text-green-600">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 hover:text-green-600">
                  Glossary
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-800 mb-4">Legal</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-700 hover:text-green-600">
                  NMLS Consumer Access
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 hover:text-green-600">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 hover:text-green-600">
                  Terms of Use
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 hover:text-green-600">
                  Disclosures & Licensing
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 hover:text-green-600">
                  Affiliated Business
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 hover:text-green-600">
                  Browser Disclaimer
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
