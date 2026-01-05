import { UserList } from '@/features/users';
import { useAuthStore } from '@/features/auth';

export const Landing = () => {
  const { user } = useAuthStore();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center bg-gray-900 text-white overflow-hidden">
        {/* Mock background image overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-transparent z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80')] bg-cover bg-center" />
        
        <div className="container mx-auto px-6 relative z-20">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              WATER TANK CLEANING & <br />
              <span className="text-secondary">CHLORINATION</span>
            </h1>
            <p className="text-xl mb-8 opacity-90 leading-relaxed">
              Dubai Municipality & Sharjah Municipality Approved. We provide high-quality
              environmental services across the United Arab Emirates.
            </p>
            <div className="flex gap-4">
              <button className="bg-secondary hover:bg-opacity-90 text-white px-8 py-3 rounded font-bold transition-all shadow-xl">
                OUR SERVICES
              </button>
              <button className="border-2 border-white hover:bg-white hover:text-primary text-white px-8 py-3 rounded font-bold transition-all">
                CONTACT US
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-20 bg-accent/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-primary mb-4">Quality Environmental Solutions</h2>
            <div className="w-24 h-1 bg-secondary mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-6">Internal Management System</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Our scalable boilerplate architecture allows for robust management of client data, 
                service history, and real-time reporting.
              </p>
              
              {user ? (
                <div className="bg-white p-8 rounded-xl shadow-sm border-l-4 border-secondary text-center">
                  <h4 className="text-xl font-semibold mb-4 text-primary">Admin Session Active</h4>
                  <p className="text-gray-500 mb-6 italic">You are currently logged in as {user.email}.</p>
                  <a 
                    href="/dashboard" 
                    className="inline-block bg-primary text-white px-6 py-2 rounded font-bold hover:bg-opacity-90 transition-all"
                  >
                    Go to Dashboard
                  </a>
                </div>
              ) : (
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 text-center">
                  <p className="text-gray-500 mb-6 italic">Please log in to access the admin management portal.</p>
                  <a 
                    href="/login" 
                    className="inline-block bg-primary text-white px-6 py-2 rounded font-bold hover:bg-opacity-90 transition-all"
                  >
                    Admin Login
                  </a>
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="h-64 bg-gray-200 rounded-lg shadow-inner overflow-hidden">
                <img src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80" alt="Work" className="w-full h-full object-cover" />
              </div>
              <div className="h-64 bg-gray-200 rounded-lg shadow-inner mt-8 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80" alt="Service" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
