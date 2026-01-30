export const CodeSamples = {
  "App.jsx": `
    import Navbar from './components/Navbar'
    import Hero from './components/Hero'
    import Features from './components/Features'
    import Testimonials from './components/Testimonials'
    import Pricing from './components/Pricing'
    import Footer from './components/Footer'
    import './App.css'
    
    
    function App() {
    
      return (
        <div className='min-h-screen bg-slate-950 text-white overflow-hidden'>
          <Navbar />
          <Hero />
          <Features />
          <Testimonials />
          <Pricing />
          <Footer />
        </div>
      )
    }`,
  "Navbar.jsx": `
    import { Button } from "@/components/ui/button";
    import { Menu, X } from "lucide-react";
    import { useState } from "react";

    export default function Navbar() {
    const [show, setShow] = useState(false);
      return (
        <nav className="bg-slate-950/20 backdrop-blur-sm">
          {show && (
            <div className="md:hidden bg-slate-900/95 backdrop-blur-lg">
              <a href="#features" className="text-blue-400 text-sm">Features</a>
              <a href="#contact" className="text-blue-400">Contact</a>
            </div>
          )}
        </nav>
      )
    }`,
  "Hero.jsx": `
import { ArrowRight, ChevronDown, Play, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { CodeSamples, floatingCards } from "../data/codeSample";
import { Button } from "./ui/button";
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
  `
};

export const floatingCards = {
  "App.jsx": {
    bgColor: "bg-blue-500/20",
    textColor: "text-blue-200",
    contentColor: "text-blue-300",
    icon: "AI",
    iconColor: "text-blue-500",
    title: "Smart Completion",
    content: "Get intelligent code suggestions as you type, powered by AI.",
  },
  "Hero.jsx": {
    bgColor: "bg-purple-500/20",
    textColor: "text-purple-200",
    contentColor: "text-purple-300",
    icon: "⚡",
    iconColor: "text-purple-400",
    title: "Auto Animation",
    content: "Dynamic animations that react to your mouse movements.",
  },
  "Navbar.jsx": {
    bgColor: "bg-emerald-500/20",
    textColor: "text-emerald-200",
    contentColor: "text-emerald-300",
    icon: "🔍",
    iconColor: "text-emerald-400",
    title: "Real-time Search",
    content: "Instant search results as you type the keyword in the world",
  }
}

export const features = [
  {
    title: "AI Powered Code Completion",
    description: "Get intelligent code suggestions as you type, powered by AI that learns from your code and create images",
    code: `function handleSubmit(){
    // AI suggests next line
    const data = await fetch('/api/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    // Auto-completed by AI
    }
    `,
    position: "left",
  },
  {
    title: "Automated Testing",
    description: "Get intelligent code suggestions as you type, powered by AI that learns from your code and create images",
    code: `
    function testSubmit(){
      // AI suggests next line
      const data = await fetch('/api/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      // Auto-completed by AI
    }
    `,
    position: "right",
  },
  {
    title: "Smart Debugging",
    description: "Get intelligent code suggestions as you type, powered by AI that learns from your code and create images",
    code: `
    function testSubmit(){
      // AI suggests next line
      const data = await fetch('/api/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      // Auto-completed by AI
    }
    `,
    position: "left",
  }
];

export const plans = [
  {
    name: "Starter",
    price: "$29.99",
    description: "Perfect for individuals",
    popular: false,
    features: [
      "Upto 5 team members",
      "100GB Storage",
      "Basic Analytics",
      "Email Support",
      "API Access",
      "Mobile App",
    ],
  },
  {
    name: "Professional",
    price: "$89.99",
    description: "Perfect for professionals",
    popular: true,
    features: [
      "Upto 25 team members",
      "200GB Storage",
      "Advanced Analytics",
      "Priority Support",
      "API Access",
      "Mobile App",
      "Custom Integration",
      "Advanced Security"
    ],
  },
  {
    name: "Enterprise",
    price: "$199.99",
    description: "For Large Organizations",
    popular: false,
    features: [
      "Unlimited Team Members",
      "Unlimited Projects",
      "Unlimited Storage",
      "Enterprise Analytics",
      "24/7 Phone Support",
      "API Access",
      "Mobile App",
      "Custom Integration",
      "Advanced Security",
      "Dedicated Account Manager",
      "Custom SLA"
    ],
  },
];

export const testimonials = [
  {
    name: "Kamran Ali",
    role: "Sr Engineering Manager, Atlassian",
    image: "./ka.jpg",
    content: "This AI powered platform has revolutionised how we write code, Intelligent code suggestion save us everyday"
  },
  {
    name: "Suyash Dubey",
    role: "Vice President, Salesforce",
    image: "./sd.jpg",
    content: "The automated testing features are game changers, We ship code directly to prod now"
  },
  {
    name: "Abdul Quadir",
    role: "Senior Frontend Engineer, Wipro",
    image: "./aq.jpg",
    content: "Our development velocity has increased by 300% after adopting this platform"
  },
]

export const footer = {
  Product: ["Features", "Pricing", "Security", "Roadmap", "Changelog"],
  Company: ["About", "Blog", "Carrers", "Press", "Partners",],
  Resources: ["Documentation", "Help Center", "API", "Webinars", "Community"],
  Legal: ["Licenses", "Privacy", "Cookie Policy", "Terms", "Compliance"],
}