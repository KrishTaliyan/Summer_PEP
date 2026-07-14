import React, { useRef } from "react";

const Hook = () => {
  const imageRef = useRef(null);
  const previewRef = useRef(null);

  const handleImage = () => {
    const file = imageRef.current.files[0];

    if (file) {
      previewRef.current.src = URL.createObjectURL(file);
    }
  };

  return (
    <div className="">
      <h1 className="text-2xl font-bold">Image</h1>

      <input
        type="file"
        accept="image/*"
        ref={imageRef}
        onChange={handleImage}
      />

      <img
        ref={previewRef}
        alt="Preview"
        className="w-64 h-64 object-cover border rounded-lg"
      />

        <button
        onClick={() => {
            previewRef.current.src = "";
            imageRef.current.value = "";
        }}
        className="Border bg-blue-400 text-1xl  font-bold px-3 mt-2"
        >
        Remove Image
        </button>
    </div>
  );
};

export default Hook;