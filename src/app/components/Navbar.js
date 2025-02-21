import Link from "next/link";
import { IoMdCall } from "react-icons/io";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full text-white bg-[#004733] z-50">
      <div className="px-10 py-5 flex justify-between items-center">
        <div className=" flex items-center gap-x-12">
          <Link href="/" className="text-3xl font-extrabold flex items-center">
            Better
          </Link>
          <div className="flex text-lg md:text-xl items-center gap-x-16">
            {/* Dropdown for "Buy" */}
            <div className="relative group">
              <Link
                href="/buy"
                className="px-6 py-4 rounded-full transition duration-300 group-hover:bg-white group-hover:text-[#004733]"
              >
                Buy
              </Link>
              <div className="absolute left-0 w-[450px] invisible group-hover:visible">
                <div className="pt-6">
                  <ul className="p-7 bg-white text-[#004733] rounded-lg shadow-lg">
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option1">Apply now</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option2">Purchase rates</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option3">Affordability calculator</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href={"/mortgage-calc"}>Mortgage calculator</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option2">Rent vs buy calculator</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option3">Find an agent</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option2">VA loans</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option3">Learning center</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Dropdown for "Refinance" */}
            <div className="relative group">
              <Link
                href="/refinance"
                className="px-6 py-4 rounded-full transition duration-300 hover:bg-white hover:text-[#004733]"
              >
                Refinance
              </Link>
              <div className="absolute left-0 w-[450px] invisible group-hover:visible">
                <div className="pt-6">
                  <ul className="p-7 bg-white text-[#004733] rounded-lg shadow-lg">
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option1">Apply now</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option2">Refinance rates</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option3">
                        Cash-out refinance calculator
                      </Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option1">Learning Center</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Dropdown for "HELOC" */}
            <div className="relative group">
              <Link
                href="/heloc"
                className="px-6 py-4 rounded-full transition duration-300 hover:bg-white hover:text-[#004733]"
              >
                HELOC
              </Link>
              <div className="absolute left-0 w-[450px] invisible group-hover:visible">
                <div className="pt-6">
                  <ul className="p-7 bg-white text-[#004733] rounded-lg shadow-lg">
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option1">Apply now</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option2">Calculate your cash</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option3">
                        Heloc vs Cash-out Refinance
                      </Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option1">Learning Center</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Dropdown for "Rates" */}
            <div className="relative group">
              <Link
                href="/rates"
                className="px-6 py-4 rounded-full transition duration-300 hover:bg-white hover:text-[#004733]"
              >
                Rates
              </Link>
              <div className="absolute left-0 w-[450px] invisible group-hover:visible">
                <div className="pt-6">
                  <ul className=" p-7  bg-white text-[#004733] rounded-lg shadow-lg">
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option1">Purchase Mortgage rates</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option2">Refinance rates</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option3">Refinance Cash-out rates</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option1">HELOC rates</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option1">Purchase VA rates</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Dropdown for "Better+" */}
            <div className="relative group">
              <Link
                href="/better-plus"
                className="px-6 py-4 rounded-full transition duration-300 hover:bg-white hover:text-[#004733]"
              >
                Better+
              </Link>
              <div className="absolute left-0 w-[450px] invisible group-hover:visible">
                <div className="pt-6">
                  <ul className=" p-7 bg-white text-[#004733] rounded-lg shadow-lg">
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option1">Get Insurance</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option2">Title and Closing</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option3">Better Attorney Match</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option1">Learning Center</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option2">Better Agent Match</Link>
                    </li>
                    <li className="p-2 m-3 hover:bg-gray-200">
                      <Link href="/buy/option3">Better Duo</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center text-lg md:text-xl gap-x-8 ml-auto">
          {/* Call Icon */}
          <div className=" px-4 py-4 border border-white flex items-center gap-x-2 text-lg rounded-full transition duration-300 hover:bg-white hover:text-[#004733 group">
            <IoMdCall className="text-white text-2xl group-hover:text-[#004733] " />{" "}
            {/* Phone Icon */}
          </div>

          {/* Sign In Button */}
          <Link
            href="/sign-in"
            className="px-6 py-3 rounded-full transition duration-300 hover:bg-white hover:text-[#004733]"
          >
            Sign In
          </Link>
        </div>
      </div>
    </nav>
  );
}
