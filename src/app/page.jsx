import Image from "next/image";
import dealDropLogo from "../app/deal-drop-logo.png";

export default function Home() {
  return (
   <>
 <main className="min-h-screen bg-linear-to-br from -orange-50 via-white to-orange-50">
  <header className="bg-white/80 backdrop:backdrop-blur-sm border-b border-gray-200 flex items-center">
    <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <Image src={dealDropLogo} alt="logo" width={140} height={140} 
        className="h-10 w-auto"/>
      </div>

    </div>
  </header>
 </main>
   </>
  );
}
