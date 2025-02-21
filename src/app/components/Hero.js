export default function Hero() {
  return (
    <section
      className="relative min-h-[130vh] flex flex-col items-center bg-[#004733] px-6"
      style={{
        backgroundImage:
          "url('https://media.better.com/better-com/homepage/hero-variant-c.webp')",
        backgroundSize: "32%",
        backgroundPosition: "bottom center",
        backgroundRepeat: "no-repeat",
        backgroundPositionY: "calc(100% + 250px)",
        minHeight: "140vh", // Ensures it takes full viewport height
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Main Content Container */}
      <div className="relative flex flex-col items-center w-full max-w-6xl mt-72">
        {/* Heading - Split into two lines */}
        <div className="text-center">
          <h1 className="text-[#1de07f] text-[9rem] leading-[8rem] font-bold mb-2">
            Mortgages
          </h1>
          <h1 className="text-[#1de07f] text-[9rem] leading-[8rem] font-bold">
            made simple
          </h1>
        </div>

        {/* Centered Content Stack */}
        <div className="flex justify-between items-center w-full mt-[12rem]">
          {/* Left Section - Button & Timer */}
          <div className="flex flex-col items-center space-y-2">
            <button className="px-16 py-7 text-xl bg-[#1de07f] rounded-full hover:bg-[#00a86b] transition duration-300">
              Start my approval
            </button>
            <p className="text-white text-lg">3 min | No credit impact</p>
          </div>

          {/* Right Section - Reviews */}
          <div className="flex flex-col items-center">
            <div className="flex items-center space-x-3">
              {/* Google Flaticon */}
              <img
                src="https://cdn-icons-png.flaticon.com/512/300/300221.png"
                alt="Google Icon"
                className="w-8 h-8"
              />
              {/* Star Ratings */}
              <div className="flex space-x-2">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/1828/1828884.png"
                  alt="Star Icon"
                  className="w-8 h-8"
                />
                <img
                  src="https://cdn-icons-png.flaticon.com/512/1828/1828884.png"
                  alt="Star Icon"
                  className="w-8 h-8"
                />
                <img
                  src="https://cdn-icons-png.flaticon.com/512/1828/1828884.png"
                  alt="Star Icon"
                  className="w-8 h-8"
                />
                <img
                  src="https://cdn-icons-png.flaticon.com/512/1828/1828884.png"
                  alt="Star Icon"
                  className="w-8 h-8"
                />
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2107/2107737.png"
                  alt="Half Star Icon"
                  className="w-8 h-8"
                />
              </div>
            </div>
            <p className="text-white text-sm mt-2">
              4.6 Stars | 3177 Google reviews
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
