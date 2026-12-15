import { Outlet } from 'react-router';
import { motion } from 'motion/react';
import { useSocketConnection } from '@/hooks/useSocketConnection';
import Header from './Header';

export default function Layout() {
  useSocketConnection();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <motion.main
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="mx-auto w-full max-w-6xl flex-1 px-4 py-8"
      >
        <Outlet />
      </motion.main>
    </div>
  );
}
