import Image from "next/image";
import Navbar from "../components/navbar";
import Vest from "./vest";

export default function Home() {
  return (
    <div>
      <div className="min-h-screen bg-base-200">


        <Vest />
      </div>
    </div>
  );
}
