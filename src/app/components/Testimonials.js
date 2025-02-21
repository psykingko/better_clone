export default function Testimonials() {
    return (
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
            What Our Customers Say
          </h2>
  
          {/* Testimonials Container */}
          <div className="flex flex-wrap justify-center gap-8">
            
            {/* Testimonial 1 */}
            <div className="w-full md:w-1/3 bg-gray-100 shadow-md p-6 rounded-lg">
              <p className="italic text-gray-700">
                "Better.com made the mortgage process stress-free! I got my approval in no time."
              </p>
              <p className="mt-4 font-semibold text-gray-800">- Arian, Homebuyer</p>
            </div>
  
            {/* Testimonial 2 */}
            <div className="w-full md:w-1/3 bg-gray-100 shadow-md p-6 rounded-lg">
              <p className="italic text-gray-700">
                "I couldn't believe how fast and easy the process was. Highly recommend!"
              </p>
              <p className="mt-4 font-semibold text-gray-800">- Amanda, First-time Buyer</p>
            </div>
  
            {/* Testimonial 3 */}
            <div className="w-full md:w-1/3 bg-gray-100 shadow-md p-6 rounded-lg">
              <p className="italic text-gray-700">
                "The best rates and no hidden fees. Everything was transparent and simple."
              </p>
              <p className="mt-4 font-semibold text-gray-800">- Paul, Refinancer</p>
            </div>
  
          </div>
        </div>
      </section>
    );
  }
  