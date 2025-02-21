"use client";

import { useState } from "react";

export default function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState(1000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(50);
  const [interestRate, setInterestRate] = useState(10);
  const [loanYears, setLoanYears] = useState(20);
  const [zipCode, setZipCode] = useState("110043"); // ZIP code stays as a string

  // Calculate Down Payment Amount
  const downPaymentAmount =
    (Number(homePrice) * Number(downPaymentPercent)) / 100;

  // Calculate Monthly Payment
  const calculateMonthlyPayment = () => {
    const loanAmount = homePrice - downPaymentAmount;
    const monthlyInterest = interestRate / 100 / 12;
    const numPayments = loanYears * 12;

    if (monthlyInterest === 0) return (loanAmount / numPayments).toFixed(2);

    const payment =
      (loanAmount * monthlyInterest) /
      (1 - Math.pow(1 + monthlyInterest, -numPayments));

    return payment.toFixed(2);
  };

  return (
    <div className="bg-[#f0f7f1] p-10 rounded-lg mt-[5rem] mx-auto h-[115vh]">
      <div className="m-14">
        <h2 className="text-5xl font-semibold text-[#313331]  mb-6">
          Mortgage Calculator
        </h2>

        <p className="text-[#545c59] w-[60%] mb-6">
          Our mortgage calculator includes key factors like homeowners
          association fees, property taxes, and private mortgage insurance
          (PMI). Get the whole picture and calculate your total monthly payment.
        </p>

        {/* Home Price & Monthly Payment */}
        <div className="flex justify-between items-center mb-10 mt-16">
          {/* Home Price Input */}
          <div className="w-1/4">
            <h4 className="text-black text-lg pb-3 font-medium">Home price</h4>
            <div className="relative">
              <span className="absolute left-3 text-2xl top-1/2 transform -translate-y-1/2 text-black">
                $
              </span>
              <input
                type="number"
                className="border border-black p-2 text-6xl font-medium rounded-lg pl-8 w-full focus:outline-none transition-all"
                value={homePrice}
                onChange={(e) => {
                  const value = e.target.value;
                  if (value === "" || /^\d+$/.test(value)) {
                    setHomePrice(value === "" ? "" : Number(value)); // Store as a number
                  }
                }}
              />
            </div>
          </div>

          {/* Monthly Payment */}
          <div className="text-center">
            <h4 className="text-gray-700 text-lg font-medium pb-3">Monthly payment</h4>
            <p className=" text-[#292b29] text-6xl font-medium">
              ${calculateMonthlyPayment()}/mo
            </p>
          </div>

          {/* Get Pre-Approved Button */}
          <button className="bg-[#004733] rounded-lg text-white px-6 py-3 font-semibold w-[15rem] h-20">
            Get Pre-Approved
          </button>
        </div>

        {/* Slider for Home Price */}
        <input
          type="range"
          min="1000"
          max="1000000"
          value={homePrice}
          className=" mt-10 w-full appearance-none cursor-pointer"
          onChange={(e) => {
            const value = e.target.value;
            setHomePrice(value === "" ? "" : Number(value)); // Allow empty input
          }}
          style={{
            WebkitAppearance: "none",
            appearance: "none",
            width: "100%",
            height: "6px",
            borderRadius: "6px",
            background: `linear-gradient(to right, #292b29 ${
              (homePrice / 1000000) * 100
            }%, #c9c9c7 ${(homePrice / 1000000) * 100}%)`,
            outline: "none",
            transition: "background 0.15s ease-in-out",
          }}
        />
        <style jsx>{`
          input[type="range"]::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 16px;
            height: 16px;
            background: #292b29;
            border: 2px solid #292b29;
            border-radius: 50%;
            cursor: pointer;
            margin-top: -5px;
          }

          input[type="range"]::-moz-range-thumb {
            width: 16px;
            height: 16px;
            background: #292b29;
            border-radius: 50%;
            cursor: pointer;
          }

          input[type="range"]::-webkit-slider-runnable-track {
            height: 6px;
            border-radius: 6px;
          }

          input[type="range"]::-moz-range-progress {
            background: #292b29;
            height: 6px;
            border-radius: 6px;
          }
        `}</style>

        {/* ZIP Code, Down Payment, Interest Rate, Loan Term */}
        <div className="grid grid-cols-5 gap-4  mt-6">
          {/* ZIP Code */}
          <div className="m-5">
            <h4 className="text-gray-700 font-medium pb-2">ZIP Code</h4>
            <input
              type="text"
              className="border text-2xl h-20 font-semibold border-black p-5 rounded-lg w-full"
              value={zipCode}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, ""); // Remove non-numeric characters
                setZipCode(value);
              }}
            />
          </div>

          {/* Down Payment */}
          <div className="m-5">
            <h4 className="text-gray-700 font-medium pb-2">Down payment</h4>
            <input
              type="number"
              className="border text-2xl h-20 font-semibold border-black p-5 rounded-lg w-full"
              value={downPaymentAmount}
              onChange={(e) => {
                const value = e.target.value;
                if (value === "" || /^\d*\.?\d*$/.test(value)) {
                  setDownPaymentPercent(
                    value === "" ? "" : (Number(value) / homePrice) * 100
                  );
                }
              }}
            />
          </div>

          {/* Down Payment Percentage */}
          <div className="m-5">
            <h4 className="text-gray-700 font-medium pb-2">% Down Payment</h4>
            <input
              type="number"
              className="border text-2xl h-20 font-semibold border-black p-5 rounded-lg w-full"
              value={downPaymentPercent}
              onChange={(e) => {
                const value = e.target.value;
                if (value === "" || /^\d*\.?\d*$/.test(value)) {
                  const numericValue = Number(value);
                  if (numericValue > 100) return; // Prevent values above 100%
                  setDownPaymentPercent(value === "" ? "" : numericValue);
                }
              }}
            />
          </div>

          {/* Interest Rate */}
          <div className="m-5">
            <h4 className="text-gray-700 font-medium pb-2">Interest Rate</h4>
            <input
              type="number"
              className="border text-2xl h-20 font-semibold border-black p-5 rounded-lg w-full"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
            />
          </div>

          {/* Loan Length */}
          <div className="m-5">
            <h4 className="text-gray-700 font-medium pb-2">Loan Length</h4>
            <select
              className="border text-2xl h-20 font-semibold border-black p-5 rounded-lg w-full"
              value={loanYears}
              onChange={(e) => setLoanYears(Number(e.target.value))}
            >
              <option value={10}>10 years</option>
              <option value={15}>15 years</option>
              <option value={20}>20 years</option>
              <option value={30}>30 years</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
