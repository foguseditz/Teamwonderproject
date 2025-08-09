import Image from "next/image";
import Navbar from "../components/navbar";
import Storepage from "./store";

export default function Home() {
  return (
    <div>
      <div className="min-h-screen bg-base-200">


        <Storepage />
      </div>
    </div>
  );
}
