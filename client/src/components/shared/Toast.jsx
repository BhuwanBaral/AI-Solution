import { Toaster as HotToaster } from 'react-hot-toast';
import { useTheme } from '../../contexts/ThemeContext';

export function Toaster() {
  const { dark } = useTheme();

  return (
    <HotToaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: dark ? '#1f2937' : '#ffffff',
          color: dark ? '#f3f4f6' : '#1f2937',
          borderRadius: '12px',
          padding: '12px 16px',
          fontSize: '14px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.12)',
          border: dark ? '1px solid #374151' : '1px solid #e5e7eb',
        },
        success: {
          iconTheme: {
            primary: '#10b981',
            secondary: dark ? '#1f2937' : '#ffffff',
          },
        },
        error: {
          iconTheme: {
            primary: '#ef4444',
            secondary: dark ? '#1f2937' : '#ffffff',
          },
        },
      }}
    />
  );
}

export default Toaster;
