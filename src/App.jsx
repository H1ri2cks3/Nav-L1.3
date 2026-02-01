import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [IsVisible, setIsVisible] = useState(false);
  
  const clickable = () =>{
    setIsVisible(!IsVisible)
  }
  
  


  return (
    <div>
      <nav className=" shadow-2xl shadow-red-700 rounded-2xl  h-13 flex justify-between align-center items-center ">
        <logo className="text-2xl text-red-500 font-black font-sans pl-3 text-shadow-2xs text-shadow-green-500">
          Hridoy
        </logo>
        <menu className={`
        hidden sm:block font-black mt-2 mr-10
        `}>
          <a
            href=""
            className="text-red-500 mr-5 text-shadow-2xs text-shadow-green-600 text-[17px] hover:border-b-[1px]"
          >
            Home
          </a>
          <a
            href=""
            className="text-red-500 hover:border-b-[1px] mr-5 text-shadow-2xs text-shadow-green-600 text-[17px]"
          >
            Products
          </a>
          <a
            className="text-red-500 mr-5 hover:border-b-[1px] text-shadow-2xs text-shadow-green-600 text-[17px]"
            href=""
          >
            Services
          </a>
          <a
            className="text-red-500 mr-5 hover:border-b-[1px] text-shadow-2xs text-shadow-green-600 text-[17px]"
            href=""
          >
            Contact
          </a>
          <a
            className="text-red-500 mr-5 hover:border-b-[1px] text-shadow-2xs text-shadow-green-600 text-[17px]"
            href=""
          >
            About
          </a>
        </menu>
        <button onClick={clickable} className={`relative block sm:hidden  mr-4  text-green-700 text-shadow-2xs text-shadow-red-500 font-black border-red-600 border-[1.5px]  px-4 py rounded-2xl `}>Menu</button>
        <menu className={` ${IsVisible === true ? 'block' : 'hidden'} sm:hidden
        flex flex-col rounded-2xl absolute right-5 pl-2 top-12 justify-center text-center 
        `}>
          <a
            href=""
            className="text-red-500 top-2 text-shadow-2xs text-shadow-green-600 text-[17px] hover:border-b-[1px]"
          >
            Home
          </a>
          <a
            href=""
            className="text-red-500 hover:border-b-[1px] top-2 text-shadow-2xs text-shadow-green-600 text-[17px]"
          >
            Products
          </a>
          <a
            className="text-red-500 top-2 hover:border-b-[1px] text-shadow-2xs text-shadow-green-600 text-[17px]"
            href=""
          >
            Services
          </a>
          <a
            className="text-red-500 top-2 hover:border-b-[1px] text-shadow-2xs text-shadow-green-600 text-[17px]"
            href=""
          >
            Contact
          </a>
          <a
            className="text-red-500 top-2 hover:border-b-[1px] text-shadow-2xs text-shadow-green-600 text-[17px]"
            href=""
          >
            About
          </a>
        </menu>
      </nav>
    </div>
  );
}

export default App;
