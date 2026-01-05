import * as React from 'react';
import { Navbar } from './Navbar';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 bg-white">
        {children}
      </main>
      <footer className="bg-primary text-white py-8 px-6 mt-auto border-t border-secondary/20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold italic mb-4">SANCO</h3>
            <p className="text-sm opacity-75">
              Providing top-notch environmental services and water treatment solutions across the UAE since 1994.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-secondary mb-4 uppercase text-sm tracking-wider">Contact Info</h4>
            <ul className="text-sm space-y-2 opacity-75">
              <li>P.O. Box: 232230, Dubai, UAE</li>
              <li>Phone: +971 4 263 7073</li>
              <li>Email: info@sancouae.com</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-secondary mb-4 uppercase text-sm tracking-wider">Quick Links</h4>
            <ul className="text-sm space-y-2 opacity-75">
              <li><a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Quality Policy</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};


