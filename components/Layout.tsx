import { ReactNode } from "react";
import FloatingCallButton from "./FloatingCallButton";
import Footer from "./Footer";
import Header from "./Header";

type LayoutProps = {
  currentPath?: string;
  city?: string;
  children: ReactNode;
};

export default function Layout({ currentPath, city, children }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F3EBDD] text-[#0E1F24]">
      <Header currentPath={currentPath} />
      <main className="flex-1">{children}</main>
      <Footer city={city} />
      <FloatingCallButton />
    </div>
  );
}
