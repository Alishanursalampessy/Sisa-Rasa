import { wajibAdmin } from "@/lib/session"; 
import { Sidebar } from "@/components/dashboard/sidebar"; 
 
export const metadata = { title: { default: "Dashboard", template: "%s | Dashboard Sisarasa" } }; 
 
export default async function LayoutDashboard({ children }) { 
  await wajibAdmin(); 
  return ( 
    <div className="flex min-h-dvh flex-col lg:flex-row"> 
      <Sidebar /> 
      <main className="flex min-w-0 flex-1 flex-col gap-5 p-4 md:p-8">{children}</main> 
    </div> 
  ); 
} 