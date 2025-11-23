import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Blog } from './components/Blog';
import { BookingForm } from './components/BookingForm';
import { Footer } from './components/Footer';
import { AuthProvider } from './context/AuthContext';
import { AuthModal } from './components/AuthModal';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <div className="min-h-screen w-full bg-dark-950 text-slate-200 selection:bg-brand-500 selection:text-white">
        <Navbar />
        <AuthModal />
        <main>
          <Hero />
          <Services />
          <Blog />
          <BookingForm />
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
};

export default App;