import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [show, setShow] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-slate-950/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 md:h-20">
          <div className="flex items-center space-x-1 group cursor-pointer">
            <img src="./modernsaas.png" alt="Modern Saas" className="w-6 h-6 sm:w-8 sm:w-8" />
            <span className="text-lg sm:text-xl md:text-2xl font-medium">
              <span className="text-white">Modern</span>
              <span className="text-blue-400">Saas</span>
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8 md:space-x-6">
            <a href="#features" className="text-white hover:text-blue-400 text-sm lg:text-base transition-colors">Features</a>
            <a href="#pricing" className="text-white hover:text-blue-400 text-sm lg:text-base transition-colors">Pricing</a>
            <a href="#testimonials" className="text-white hover:text-blue-400 text-sm lg:text-base transition-colors">Testimonials</a>
            <a href="#contact" className="text-white hover:text-blue-400 text-sm lg:text-base transition-colors">Contact</a>
          </div>
          <Button className="md:hidden p-2 text-gray-300 hover:text-white cursor-pointer" onClick={() => setShow(!show)}>
            {show ?
              <X className="w-5 h-5 sm:w-6 sm:h-6" /> :
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            }
          </Button>
        </div>
      </div>
      {show && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800/50 animate-in slide-in-from-top duration-300">
          <div className="px-4 py-4 sm:py-6 space-y-3 sm:space-y-4">
            <a href="#features" className="block text-white hover:text-blue-400 text-sm lg:text-base transition-colors">Features</a>
            <a href="#pricing" className="block text-white hover:text-blue-400 text-sm lg:text-base transition-colors">Pricing</a>
            <a href="#testimonials" className="block text-white hover:text-blue-400 text-sm lg:text-base transition-colors">Testimonials</a>
            <a href="#contact" className="block text-white hover:text-blue-400 text-sm lg:text-base transition-colors">Contact</a>
          </div>
        </div>
      )}
    </nav>
  )
}