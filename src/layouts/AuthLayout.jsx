import AuthBrandingSidebar from '../components/AuthBrandingSidebar';

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-surface-container-lowest">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
        {/* Branding Section */}
        <AuthBrandingSidebar />

        {/* Form Section */}
        <div className="bg-surface p-8 md:p-16 lg:p-24 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
