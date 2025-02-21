export default function Features() {
    return (
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
            Why Choose Better.com?
          </h2>
          
          {/* Feature Cards */}
          <div className="flex flex-wrap justify-center gap-8">
            
            {/* Feature 1 */}
            <div className="w-full md:w-1/3 bg-white shadow-lg p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                Fast Approvals
              </h3>
              <p className="text-gray-600">
                Get pre-approved for your mortgage in minutes, not days.
              </p>
            </div>
  
            {/* Feature 2 */}
            <div className="w-full md:w-1/3 bg-white shadow-lg p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No Hidden Fees
              </h3>
              <p className="text-gray-600">
                We provide complete transparency with no surprise charges.
              </p>
            </div>
  
            {/* Feature 3 */}
            <div className="w-full md:w-1/3 bg-white shadow-lg p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                Competitive Rates
              </h3>
              <p className="text-gray-600">
                Access some of the best mortgage rates in the market.
              </p>
            </div>
  
          </div>
        </div>
      </section>
    );
  }
  