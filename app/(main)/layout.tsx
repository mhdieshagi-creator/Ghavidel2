import type { Metadata } from "next";
import "../globals.css";
import { AppProvider } from "../../context/AppContext";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import AuthModal from "../../components/AuthModal";
import Chatbot from "../../components/Chatbot";

export const metadata: Metadata = {
  title: "پلتفرم آموزشی سعید قویدل | خودشناسی و مولانا",
  description: "پلتفرم رسمی آموزش خودشناسی، عرفان عملی و شرح غزلیات مولانا توسط استاد سعید قویدل - ویژه رهروان دوره‌های بیداری",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-white text-text-body font-sans bg-persian-glow">
        <AppProvider>
          <Header />
          <main className="flex-grow flex flex-col">{children}</main>
          <Footer />
          <AuthModal />
          <Chatbot />
        </AppProvider>
      </body>
    </html>
  );
}


