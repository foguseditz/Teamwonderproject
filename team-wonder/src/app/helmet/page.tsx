import Image from "next/image";
import Navbar from "../components/navbar";
import HelmetStore from "./helmet";

export default function Home() {
  return (
    <div>
      <div className="min-h-screen bg-base-200">

        <HelmetStore />

      
      </div>
    </div>
  );
}
