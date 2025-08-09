"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* วิดีโอเป็น background */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="/homepage.mp4"
        autoPlay
        muted
        loop
      />

      {/* เนื้อหาทับบน video */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white bg-black/40">
        <h1 className="text-5xl font-bold mb-4">Welcome to Team Wondy</h1>
        <p className="text-lg max-w-xl text-center mb-6">
          This is top tectical gear store for military and law enforcement enthusiasts.
        </p>
        <button
          onClick={() => router.push("/store")}
          className="px-6 py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition"
        >
          Go Shopping
        </button>
      </div>
    </div>
  );
}
