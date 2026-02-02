
const RightCardContent = (props) => {
  return (
   <div className="absolute top-0 left-0 h-full w-full  p-6 flex flex-col justify-between">
                <div>
                    <h2 className="bg-white  h-9 w-9 rounded-full flex justify-center items-center font-bold ">{props.id+1}</h2>

                </div>
                <div className="">
                    <div>
                        <p className="text-white mb-6 leading-6">{props.intro}</p>
                    </div>

                    <div className="flex">
                    <button style={{backgroundColor:props.color}} className=" text-white px-5 py-1 pr-8 rounded-full">{props.tag}</button>

                        <button style={{backgroundColor:props.color}} className=" text-white px-5  py-1 rounded-full"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right-icon lucide-arrow-right"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></button>
                    </div>
                </div>

            </div>
  )
}

export default RightCardContent
