import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className="relative text-white bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/mapfooter.jpg')" }}
    >
      {/* Background Overlay (#52658C with opacity for readability) */}
      <div className="absolute inset-0 bg-[#52658C]/90" />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid gap-16 xl:grid-cols-3">
          {/* Company */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Aussiz Education"
                className="h-14 w-auto"
              />

              <div>
                <h2 className="text-2xl font-bold">
                  Aussiz Education
                </h2>
                <p className="text-sm text-gray-200">
                  & Training Ltd
                </p>
              </div>
            </Link>

            <p className="max-w-md text-gray-200 leading-7">
              Empowering students and professionals through internationally
              recognized language training, ICT programs, computer packages,
              and global education pathways.
            </p>

            <div className="flex items-center gap-4">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-[#E97304] transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-[#E97304] transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-[#E97304] transition"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://wa.me/254700000000"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-green-500 transition"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-10 xl:col-span-2 md:grid-cols-4">
            {/* Programs */}
            <div>
              <h3 className="font-semibold text-lg mb-5">
                Programs
              </h3>

              <ul className="space-y-3 text-gray-200">
                <li>
                  <Link
                    href="/programs/computer_packages"
                    className="hover:text-white"
                  >
                    Computer Packages
                  </Link>
                </li>

                <li>
                  <Link
                    href="/programs/ielts"
                    className="hover:text-white"
                  >
                    IELTS Training
                  </Link>
                </li>

                <li>
                  <Link
                    href="/programs/pte"
                    className="hover:text-white"
                  >
                    PTE Academic
                  </Link>
                </li>

                <li>
                  <Link
                    href="/programs/german"
                    className="hover:text-white"
                  >
                    German Language
                  </Link>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-lg mb-5">
                Quick Links
              </h3>

              <ul className="space-y-3 text-gray-200">
                <li>
                  <Link href="/about" className="hover:text-white">
                    About Us
                  </Link>
                </li>

                <li>
                  <Link href="/news" className="hover:text-white">
                    News & Updates
                  </Link>
                </li>

                <li>
                  <Link
                    href="/programs/ielts-booking"
                    className="hover:text-white"
                  >
                    Book IELTS Test
                  </Link>
                </li>

                <li>
                  <Link href="/contact" className="hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-semibold text-lg mb-5">
                Resources
              </h3>

              <ul className="space-y-3 text-gray-200">
                <li>
                  <Link href="/blog" className="hover:text-white">
                    Blog
                  </Link>
                </li>

                <li>
                  <Link href="/faq" className="hover:text-white">
                    FAQs
                  </Link>
                </li>

                <li>
                  <Link href="/privacy" className="hover:text-white">
                    Privacy Policy
                  </Link>
                </li>

                <li>
                  <Link href="/terms" className="hover:text-white">
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold text-lg mb-5">
                Contact
              </h3>

              <ul className="space-y-3 text-gray-200">
                <li>Komora Centre, 4th Floor</li>
                <li>Rooms 413 & 415</li>
                <li>Eldoret, Kenya</li>
                <li>+254 700 000 000</li>
                <li>info@aussiz.co.ke</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-200 text-center md:text-left">
            © {new Date().getFullYear()} Aussiz Education & Training Ltd. All
            rights reserved.
          </p>

          <p className="text-sm text-gray-200">
            Designed & Developed by{" "}
            <a
              href="https://laamilabs.co.ke"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E97304] hover:underline font-medium"
            >
              Laami Labs
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}