import React from "react";
import laptop from "../assets/Images/laptop.jpg"
function Experts()
{
    return(
        <div className="max-w-[1240px] mx-auto my-19  md:grid grid-cols-2 p-3">
            <div className="col-span-1 md:w-[80%] text-center">
                <img src={laptop} alt="" />
            </div>
            <div className="col-span-1 flex flex-col justify-center">
                <h2 className="text-[#00df9a] font-bold my-2">Learn with Experties</h2>
                <p className="my-2 text-justify">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nisi dignissimos aspernatur praesentium eaque maiores hic cumque aperiam repellat tempora repellendus, cupiditate mollitia distinctio accusantium quisquam id delectus exercitationem odio vero!</p>
                <button className="w-[30%] bg-black text-white p-3 rounded-2xl">Get Started</button>
            </div>
        
        </div>
    )
}

export default Experts;