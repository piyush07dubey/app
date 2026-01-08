import Image from "next/image";
import dealDropLogo from "../app/deal-drop-logo.png";
import { Button } from "@/components/ui/button";
import { LogIn } from "lucide-react";
import AddProducts from "@/components/ui/AddProducts"
import { Rabbit, Shield, Bell } from "lucide-react";
export default function Home() {
  const user=null
  const products=[]
    const FEATURES = [
    {
      icon: Rabbit,
      title: "Lightning Fast",
      description:
        "Deal Drop extracts prices in seconds, handling JavaScript and dynamic content",
    },
    {
      icon: Shield,
      title: "Always Reliable",
      description:
        "Works across all major e-commerce sites with built-in anti-bot protection",
    },
    {
      icon: Bell,
      title: "Smart Alerts",
      description: "Get notified instantly when prices drop below your target",
    },
  ];
  return (
   <>
 <main className="min-h-screen bg-linear-to-br from -orange-50 via-white to-orange-50">
  <header className="bg-white/80 backdrop:backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
    <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <Image src={dealDropLogo} alt="logo" width={140} height={140} 
        className="h-10 w-auto"/>
      </div>
      <Button variant="default" size="sm" className="bg-orange-500
       hover:bg-orange-600 gap-2 ">
        <LogIn className="w-4 h-4" /> Sign In</Button>

    </div>
  </header>
  <section className="py-20 px-4">
    <div className="max-w-7xl mx-auto text-center">
      <div className="inline-flex items-center gap-2 bg-orange-100
       text-orange-700 px-2 py-1 rounded-full text-sm font-medium mb-6">
        Made with love</div>
      <h2 className="text-4xl font-bold mb-4 text-gray-800"> Never Miss a Price Drop</h2>
      <p className="text-xl mt-4 text-gray-600 mb-12 max-w-2xl mx-auto">Deal Drop is a price tracking tool that
         helps you find the best deals on products you want to buy.</p>
         <AddProducts user={user}/>

         {products.length===0 &&( <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16">
          {FEATURES.map(({icon:Icon,title,description})=>(
            <div key={title} className="bg-white p-6 rounded-xl border border-gray-200">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center
              mb-4 mx-auto">
              <Icon className="w-6 h-6 text-orange-500" />
              <h3 className="text-gray mb-2 font-semibold">{title}</h3>
              </div>
              <p className="text-gray-600 text-sm">{description}</p>
            </div>
          ))}
          </div>)}
    </div> 

  </section>  
 </main>
   </>
  );
}
