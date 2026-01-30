import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { footer } from '../data/homepage';

export default function Footer() {
  return (
    <footer className='border-t border-slate-800 bg-slate-950/50 backdrop-blur-sm'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16'>
        {/* {Main Content hidden on mobile} */}
        <div className='hidden sm:grid sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 lg:gap-12 mb-8 sm:mb-12'>
          <div className='col-span-1 sm:col-span-3 lg:col-span-2 text-center sm:text-left'>
            <div className='flex items-center justify-center sm:justify-start space-x-2 mb-3 sm:mb-4'>
              <div className='rounded-lg'>
                <img src="./modernsaas.png" alt="Modern Saas" className='w-6 h-6 sm:w-8 sm:h-8' />
              </div>
              <span className='text-lg sm:text-xl font-bold'>
                <span className='text-white'>Modern</span>
                <span className='text-blue-400'>Saas</span>
              </span>
            </div>
            <p className='text-gray-400 mb-4 sm:mb-6 max-w-xs mx-auto sm:mx-0 text-sm sm:text-base'>
              Transform your workflow with our AI-powered platform and automation, Built for modern teams
            </p>
            <div className='flex items-center justify-center sm:justify-start space-x-3 sm:space-x-4'>
              <a href="#" className='p-2 sm:p-2.5 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors duration-200'>
                <Github className='w-5 h-5 sm:w-6 sm:h-6' />
              </a>
              <a href="#" className='p-2 sm:p-2.5 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors duration-200'>
                <Twitter className='w-5 h-5 sm:w-6 sm:h-6' />
              </a>
              <a href="#" className='p-2 sm:p-2.5 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors duration-200'>
                <Linkedin className='w-5 h-5 sm:w-6 sm:h-6' />
              </a>
              <a href="#" className='p-2 sm:p-2.5 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors duration-200'>
                <Mail className='w-5 h-5 sm:w-6 sm:h-6' />
              </a>
            </div>
          </div>
          {/* {Footer Links visible on sm and up} */}
          <div className='sm:col-span-3 lg:col-span-4'>
            <div className='grid grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12'>
              {Object.entries(footer).map(([key, value]) => (
                <div key={key}>
                  <h3 className='font-semibold text-white mb-3 sm:mb-4 text-sm sm:text-base'>{key}</h3>
                  <ul className='space-y-2 sm:space-y-3'>
                    {value.map((item, index) => (
                      <li key={index}>
                        <a href="#" className='text-gray-400 hover:text-white transition-colors duration-200 text-xs sm:text-base'>
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>

                </div>

              ))}

            </div>

          </div>
          {/* {Copyright visible on sm and up} */}
        </div>
        <div className='text-center mt-6 sm:mt-0'>
          <p className='text-gray-400 text-xs sm:text-sm'>
            &copy; {new Date().getFullYear()} Modern Saas. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}