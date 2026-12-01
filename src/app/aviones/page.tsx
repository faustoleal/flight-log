import AvionesPage from "@/src/components/views/AvionesPage";
import Sidebar from "../../components/ui/Sidebar";
import Topbar from "../../components/ui/Topbar";

export default function Aviones() {
  return (
    <main className="min-h-screen flex bg-[#f4f2ed]">
      <Sidebar />
      <div className="w-full min-[850px]:w-[calc(100%_-_246px)] min-w-[0]">
        <Topbar />
        <AvionesPage />
      </div>
    </main>
  );
}
