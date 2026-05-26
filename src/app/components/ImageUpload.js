"use client";

import { useRef, useState } from "react";

export default function ImageUpload() {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);

  function handleFileChange(e) {
    const selected = e.target.files[0];
    if (selected) setFile(selected);
  }

  return (
    <div  
      className="
        mt-6
        mx-auto
        w-[96%] md:w-[98%]       
        bg-white/5 backdrop-blur-md
        border border-white/10
        rounded-xl
        p-4
        text-sm
      "
    >
      <p className="pl-1 mb-3 text-gray-300 font-medium">
        Select Image for Analysis
      </p>

      <div
        onClick={() => inputRef.current.click()}
        className="
          cursor-pointer 
          border border-dashed border-white/20
          rounded-lg
          py-4 md:py-6
          flex flex-col items-center justify-center
          text-white
          hover:border-white/40
          transition
        "
      >
        <span className="text-base">Upload Image</span>
        <span className="text-xs mt-1">From your computer or phone</span>

        {file && (
          <div className="mt-3 flex items-center gap-2 text-xs">
            <span className="text-blue-400 truncate max-w-[220px]">
              {file.name}
            </span>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setFile(null);
                inputRef.current.value = "";
              }}
              className="text-gray-400 hover:text-red-400 transition"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleFileChange}
      />
    </div>
  );
}
