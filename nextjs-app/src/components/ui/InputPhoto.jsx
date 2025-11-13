import React from "react";

const InputPhoto = ({ onImageChange }) => {
  return (
    <div className="relative my-3 w-full">
      <input
        type="file"
        accept="image/*"
        required
        onChange={onImageChange}
        id="file_input"
        className=" text-md w-full rounded-xl bg-gunmetal px-4 py-3 text-white outline-none file:mr-4 file:cursor-pointer file:rounded-xl file:border-0 file:bg-cyan-500 file:px-4 file:py-2 file:text-white file:transition-all file:hover:bg-cyan-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400"
      />
      <span className="m-2 flex justify-end text-xs text-gray-400 md:absolute md:right-4 md:top-1/2 md:m-0 md:-translate-y-1/2">
        JPG, PNG, hasta 15MB
      </span>
    </div>
  );
};

export default InputPhoto;
