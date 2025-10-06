import CustomSidebar from "./SharedComponent/CustomSidebar";
import CustomNav from "./SharedComponent/CustomNav";
import { useLocation } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";
import { Outlet } from "react-router-dom";

function MainContent() {
  const location = useLocation();
  const isMobile = useIsMobile();
  const leftMargin = !isMobile ? "240px" : "0px";
  
  const isChatPage = location.pathname.toLowerCase().includes("chat");
  return (
    <main
      className={`flex-1 min-h-0 flex flex-col min-h-screen transition-all duration-300 bg-white dark:bg-zinc-800 ${isChatPage ? "overflow-hidden" : "overflow-y-auto"}`}
      style={{ marginLeft: leftMargin }}
    >
     <Outlet />
    </main>
  );
}

export default function AppShell() {
  return (
    <div className="flex flex-col min-h-screen w-full">
      <CustomNav />
      <div className="flex flex-1 min-h-0">
        <CustomSidebar />
        <MainContent />
      </div>
    </div>
  );
}
