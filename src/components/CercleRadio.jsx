// COMPONENTS
import { useState } from "react";

// IMAGES
import check from "../assets/images/icon-check.svg";

export default function CercleRadio() {
  const [isCheck, setIsCheck] = useState(false);

  const handleCheckItem = () => {
    setIsCheck(!isCheck);
  };
  return (
    <div
      onClick={handleCheckItem}
      className={`h-5 w-5 rounded-full border-2 border-gray-500 cursor-pointer ml-2 relative
    ${isCheck ? "bg-gradient-to-r from-cyan-400 to-purple-500" : ""}`}
    >
      {isCheck && (
        <img
          className=" absolute top-2/4 left-2/4 -translate-x-2/4 -translate-y-2/4 w-3  "
          src={check}
          alt="Check item"
        />
      )}
    </div>
  );
}
