// COMPONENTS
import { useState } from "react";

// IMAGES
import check from "../assets/images/icon-check.svg";
import cross from "../assets/images/icon-cross.svg";

export default function ListItem({itemValue, deleteFunction}) {
  const [isCheck, setIsCheck] = useState(false);

  const handleCheckItem = () => {
    setIsCheck(!isCheck);
  };



  return (
    <li className="bg-slate-800 p-4 flex justify-between items-center gap-3 text-white border-b border-gray-600 group">
      <div onClick={handleCheckItem} className="item-text-container flex items-center gap-3 flex-grow cursor-pointer ">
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
        <p className={` ${isCheck ? "line-through text-gray-600" : ""}`}>{itemValue}</p>
      </div>

      <button type="button" className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <img onClick={deleteFunction} className="w-4 " src={cross} alt="Delete item" />
      </button>
    </li>
  );
}
