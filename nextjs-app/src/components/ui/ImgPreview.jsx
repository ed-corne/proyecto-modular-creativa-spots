import React from "react";

const ImgPreview = ({
  preview,
  width = "",
  maxHeight = "max-h-96",
  justify = "justify-center",
  marginY = "my-6",
}) => {
  return (
    <div
      className={`${justify}  flex w-full items-center overflow-hidden rounded-xl`}
    >
      <img
        src={preview}
        alt="Preview"
        className={`${width} ${maxHeight} ${marginY} rounded-xl object-contain`}
      />
    </div>
  );
};

export default ImgPreview;
