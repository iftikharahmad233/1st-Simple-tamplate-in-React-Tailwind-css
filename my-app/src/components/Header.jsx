import React, { useState } from "react";
import {AiOutlineMenu,AiOutlineClose} from "react-icons/ai";
function Header()
{
    let [toggle,setToggle]=useState(false);
    return(
        <div className="bg-[#314353] p-4">
            <div className="max-w-[1240px] py-[11px] flex justify-between items-center mx-auto">
                <div className="text-3xl font-bold">Iftikhar Ahmad</div>
                {
                    toggle ? 
                    <AiOutlineClose onClick={()=>{setToggle(!toggle)}} className="text-white text-3xl block md:hidden"/>
                    :
                    <AiOutlineMenu onClick={()=>{setToggle(!toggle)}} className="text-white text-3xl block md:hidden"/>

                }
                
                
                <ul className="hidden md:flex text-white gap-10"> 
                    <li>Home</li>
                    <li>company</li>
                    <li>Skills</li>
                    <li>About</li>
                    <li>Contact</li>
                </ul>
                
                {/* responcive */}
                 <ul className={`duration-300 md:hidden text-white w-full h-screen fixed bg-black top-[92px]
                   ${toggle ? 'left-[0]' : 'left-[-100%] '} 
                 `}> 
                    <li className="p-5">Home</li>
                    <li className="p-5">company</li>
                    <li className="p-5">Skills</li>
                    <li className="p-5">About</li>
                    <li className="p-5">Contact</li>
                </ul>
            </div>
        </div>
    )
}
export default Header;