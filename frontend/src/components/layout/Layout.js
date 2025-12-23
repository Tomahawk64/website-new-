import React from "react";
import { Outlet } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/chat/ChatWidget";
import { LanguageProvider } from "@/context/LanguageContext";

export default function Layout() {
  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col bg-[#020617] text-[#F8FAFC]">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <ChatWidget />
      </div>
    </LanguageProvider>
  );
}
