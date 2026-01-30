import { ArrowRight, ChevronDown, Play, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { CodeSamples, floatingCards } from "../data/homepage";
import { Button } from "./ui/button";
import SyntaxHighlighter from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";

export default function Hero() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState("App.jsx");

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const activeCard = floatingCards[active];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 sm:pt-20 md:pt-24 lg:pt-32 px-4 sm:px-16 lg:px-8 overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{ background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(59, 130, 246, 0.15), transparent 10%)` }}
      />

      <div className="absolute top-20 left-4 sm:left-10 w:48 sm:w-72 h-48 sm:h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-4 sm:right-10 w:64 sm:w-96 h-64 sm:h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      <div className="relative max-w-7xl mx-auto text-center w-full">
        <div className="relative max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center text-center lg:text-left">
          <div className="relative order-1 w-full">
            <div className="inline-flex items-center space-x-2 backdrop-blur-xl px-3 py-2 sm:px-4 bg-blue-500/10 border border-blue-500/20 rounded-full mb-4 sm:mb-6 animate-in slide-in-from-bottom duration-700">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-xs sm:text-sm text-blue-300">Build Modern SaaS with AI in Minutes</span>
            </div>
            <h1 className="text-5xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold mb-4 sm:mb-6 animate-in slide-in-from-bottom duration-700 delay-100 leading-tight">
              <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent block mb-1 sm:mb-2">Code Faster</span>
              <span className="bg-gradient-to-b from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent block mb-1 sm:mb-2">Build Better</span>
              <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent block mb-1 sm:mb-2">Ship Errorless with AI</span>
            </h1>
            <p className="text-gray-400 text-md sm:text-base lg:text-lg max-w-2xl mx-auto lg:mx-0 sm:mb-8 animate-in slide-in-from-bottom duration-700 delay-200 leading-relaxed">Build modern SaaS applications with AI in minutes. Get started with our free templates and tools. Build modern SaaS applications with AI in minutes. Get started with our free templates and tools.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-8 sm:mb-12 animate-in slide-in-from-bottom duration-700 delay-300">
              <Button size="lg" className="group w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-6 bg-gradient-to-b from-blue-600 to-blue-400 rounded-lg font-semibold transition-transform duration-300 hover:scale-102 cursor-pointer text-sm sm:text-base">Get Started <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" /></Button>
              <Button size="lg" className="group w-full sm:w-auto px-6 sm:px-8 py-6 sm:py-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg font-semibold transition-transform duration-300 hover:bg-white/10 cursor-pointer text-sm sm:text-base">
                Watch Demo <span className="p-2 bg-white/10 rounded-full group-hover:bg-white/20 transition-colors duration-300"><Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white" /></span>
              </Button>
            </div>
          </div>
          <div className="relative order-2 w-full">
            <div className="relative bg-white/5 backdrop-blur-xl rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-2xl border border-white/10">
              <div className="bg-gradient-to-br from-gray-900/20 to-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden h-[280px] lg:h-[450px] sm:h-[350px] border border-white/5">
                {/*Editor Header*/}
                <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 bg-white/5 backdrop-blur-sm border-b border-white/10">
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1 sm:space-x-2 mt-[1px]">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500" />
                      <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500" />
                      <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500" />
                    </div>
                    <div className="text-xs sm:text-sm text-gray-300">Modern Saas IDE</div>
                  </div>
                  <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 cursor-pointer" />
                </div>
                {/*Editor Body*/}
                <div className="p-2 sm:p-4 relative h-full">
                  <div className="flex space-x-1 sm:space-x-2 mb-3 sm:mb-4 overflow-x-auto">
                    <button className={`px-3 py-2 backdrop-blur-sm text-xs sm:text-sm rounded-t-lg rounded-b-none border transition-all duration-200 whitespace-nowrap ${active === "App.jsx" ? "bg-blue-500/30 text-white border-blue-400/20" : "bg-white/5 hover:bg-white/10 border-white/10 text-gray-300"}`} onClick={() => setActive("App.jsx")}>App.jsx</button>
                    <button className={`px-3 py-2 backdrop-blur-sm text-xs sm:text-sm rounded-t-lg rounded-b-none border transition-all duration-200 whitespace-nowrap ${active === "Navbar.jsx" ? "bg-blue-500/30 text-white border-blue-400/20" : "bg-white/5 hover:bg-white/10 border-white/10 text-gray-300"}`} onClick={() => setActive("Navbar.jsx")}>Navbar.jsx</button>
                    <button className={`px-3 py-2 backdrop-blur-sm text-xs sm:text-sm rounded-t-lg rounded-b-none border transition-all duration-200 whitespace-nowrap ${active === "Hero.jsx" ? "bg-blue-500/30 text-white border-blue-400/20" : "bg-white/5 hover:bg-white/10 border-white/10 text-gray-300"}`} onClick={() => setActive("Hero.jsx")}>Hero.jsx</button>
                  </div>
                  <div className="relative overflow-hidden flex-grow">
                    <SyntaxHighlighter language="javascript" style={nightOwl} customStyle={{
                      margin: 0,
                      borderRadius: "8px",
                      fontSize: "11px",
                      lineHeight: "1.4",
                      height: "100%",
                      border: "1px solid #3c3c3c",
                    }}>
                      {CodeSamples[active]}
                    </SyntaxHighlighter>
                  </div>
                </div>
              </div>
              {/*floating cards*/}
              <div className={`hidden lg:block absolute bottom-4 right-4 transform translate-x-8 translate-y-8 w-72 ${floatingCards[active].bgColor} background-blur-xl rounded-lg p-4 border border-white/20`}>
                <div className="flex items-center space-x-2 mb-2">
                  <div className={`w-6 h-6 flex items-center justify-center text-sm font-bold ${activeCard.iconColor}`}>{activeCard.icon}</div>
                  <span className={`text-sm font-medium ${activeCard.textColor}`}>{activeCard.title}</span>
                </div>
                <p className={`text-sm text-left ${activeCard.contentColor}`}>{activeCard.content}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}