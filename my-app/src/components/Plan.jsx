function Plan()
{
    return (
        <div className="py-[100px] px-2">
            <div className="max-w-[1240px] mx-auto md:grid grid-cols-3 gap-5">
                <div className="shadow-xl h-[450px] hover:scale-105 duration-500 my-4   text-center">
                    <h2 className="font-bold text-3xl mt-8">Web Development</h2>
                    <h3 className="font-bold text-3xl mt-8">$149</h3>
                    <p className="p-4 text-xl mt-8">Lorem, ipsum dolor sit amet consectetur <br /><br /> adipisicing elit. Possimus dolores ex <br /><br />eveniet perferendis.</p>
                    <button className="text-black bg-emerald-400 rounded-xl h-9 w-[130px] mt-6">Start Trails</button>
                </div>
                
                <div className="shadow-xl h-[450px] hover:scale-105 duration-500 my-4   text-center">
                    <h2 className="font-bold text-3xl mt-8">APP Development</h2>
                    <h3 className="font-bold text-3xl mt-8">$179</h3>
                    <p className="p-4 text-xl mt-8">Lorem, ipsum dolor sit amet consectetur <br /><br /> adipisicing elit. Possimus dolores ex <br /><br />eveniet perferendis.</p>
                    <button className="text-black bg-emerald-400 rounded-xl h-9 w-[130px] mt-6">Start Trails</button>
                </div>

                <div className="shadow-xl h-[450px] hover:scale-105 duration-500 my-4   text-center">
                    <h2 className="font-bold text-3xl mt-8">Game Development</h2>
                    <h3 className="font-bold text-3xl mt-8">$199</h3>
                    <p className="p-4 text-xl mt-8">Lorem, ipsum dolor sit amet consectetur <br /><br /> adipisicing elit. Possimus dolores ex <br /><br />eveniet perferendis.</p>
                    <button className="text-black bg-emerald-400 rounded-xl h-9 w-[130px] mt-6">Start Trails</button>
                </div>
               
            </div>
        </div>
    )
}
export default Plan;