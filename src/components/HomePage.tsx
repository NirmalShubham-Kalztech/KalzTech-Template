import React from "react";

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-[#0b1230] text-white h-screen flex items-center">
        <div className="container mx-auto flex items-center justify-between px-10">
          
          {/* Left Content */}
          <div className="w-1/2">
            <span className="border border-orange-500 text-orange-500 px-4 py-1 rounded-full text-sm">
              SOLUTEK IT SERVICES
            </span>

            <h1 className="text-6xl font-bold mt-8">
              The Beauty Behind <br /> IT Services.
            </h1>

            <p className="text-gray-400 mt-6 text-lg">
              Where your interests international networks intersect provide custom software solutions for any value software.
            </p>

            <div className="flex items-center gap-6 mt-10">
              <button className="bg-orange-500 px-8 py-3 rounded-full text-white font-bold">
                EXPLORE MORE
              </button>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 border border-white rounded-full flex items-center justify-center">
                  ▶
                </div>
                <span className="text-white font-semibold">WATCH VIDEO</span>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="w-1/2 flex justify-end">
            <div className="relative">
              <div className="w-[420px] h-[520px] rounded-full bg-[#0c163a] absolute -top-10 -right-10"></div>
              <img
                src="https://i.ibb.co/9YhT9Q2/hero.png"
                alt="man"
                className="relative w-[420px] h-[520px] object-cover"
              />
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
