import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';

const UserLayout = () => {
    return (
        // <div className="min-h-screen flex flex-col font-inter bg-slate-50">
        //     <Navbar />
        //     <main className="flex-grow pt-16">
        //         <Outlet />
        //     </main>
        //     <Footer />
        // </div>


         <div className="flex min-h-screen flex-col bg-[var(--credspy-bg)]">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
 </div>

    );
};

export default UserLayout;
