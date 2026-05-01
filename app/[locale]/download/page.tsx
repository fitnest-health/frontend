"use client";

import { useRouter } from "next/navigation";
import { IoMdClose } from "react-icons/io";

export default function DownloadPage() {
  const router = useRouter();

  return (
    <div className="flex items-center justify-center h-screen bg-gray-50 relative">

      <button
        onClick={() => router.push("/")} // ana səhifəyə yönləndirir
        className="absolute top-4 right-4 p-2 rounded-full bg-gray-200 hover:bg-gray-300"
        aria-label="Ana səhifəyə qayıt"
      >
       <IoMdClose />
      </button>

      <div className="text-center p-6 rounded-lg shadow-lg bg-white">
        <h1 className="text-2xl font-bold mb-4">Hörmətli İstifadəçi</h1>
        <p className="text-lg mb-6">
          Zəhmət olmasa mobil tətbiqi yükləmək üçün aşağıdakı düymələrdən istifadə edin.
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href=""
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700" >
            Google Play
          </a>
          <a
            href=""
            className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800">
            App Store
          </a>
        </div>
      </div>
    </div>
  );
}
