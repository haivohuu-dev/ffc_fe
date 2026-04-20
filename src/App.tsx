import { Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Outlet />
      </div>
      <Toaster position="top-right" />
    </AuthProvider>
  );
}

export default App;
