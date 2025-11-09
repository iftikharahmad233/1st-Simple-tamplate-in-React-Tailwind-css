function NewLetter()
{
    return (
        <div className="bg-[#2699fb] w-full p-4">
            <div className="max-w-[1240] mx-auto md:flex justify-between py-[50px]">
                <div className="m-2">
                    <h1 className="text-[20px]  text-white font-bold md:text-[30px]">Want to learn latest I.T Skills</h1><br></br>
                    <span className="text-white">sign up to nNewsLetter</span>
                </div>

                <div className="m-2">
                <input type="text" placeholder="Email" className="p-3 mr-2  text-slate-900  border-b-emerald-500 border-2 rounded" />
                <button className=" bg-black text-white p-3 rounded-2xl">Get Started</button>
                <br />
                <br></br>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. <br></br> Corrupti totam.</p>
                </div>
            </div>
        </div>
    )
}
export default NewLetter;