import { testimonials } from "../data/homepage";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-start gap-8 sm:gap-12 lg:gap-16">
          {/* Left Side */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              What Developers are saying about us
            </h2>
            <p className="text-gray-400 text-base text-xl sm:text-lg lg:text-2xl mx-auto">
              Everything you need to build, test and deploy with AI Powered development tools
            </p>
          </div>
          {/* Right Side */}
          <div className="w-full lg:w-1/2">
            <div className="space-y-6 sm:space-y-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl sm:rounded-2xl p-4 sm:p-6">
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <div className="flex-shrink-0">
                      <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                        "
                      </div>
                    </div>
                    <div className="flex-grow">
                      <p className="text-white text-base sm:text-lg leading-relaxed mb-3 sm:mb-4 ">
                        {testimonial.content}
                      </p>
                      <div className="flex items-center space-x-2 sm:space-x-3">
                        <img src={testimonial.image} alt={testimonial.name} className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full object-cover" />
                        <div>
                          <h4 className="text-white font-semibold text-sm sm:text-base">{testimonial.name}</h4>
                          <p className="text-gray-400 text-xs sm:text-sm">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}