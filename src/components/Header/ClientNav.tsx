"use client";
import { usePathname } from 'next/navigation';
import NavBar from './Navbar';

export default function ClientNav() {
  const pathname = usePathname();
  
  if (pathname === '/') {
    return null; // Remove navbar at the top of the homepage
  }
  
  return <NavBar />;
}
