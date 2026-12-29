import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex gap-4 flex-col text-white px-5 min-h-[44vh] py-12 md:py-16 items-center justify-center text-center">
        <div className="font-bold text-3xl sm:text-4xl md:text-5xl">Spoil The Creator</div>
        <p className="max-w-xl text-sm sm:text-base text-slate-200">A crowdfunding platform for creators. Get funded by your fans and followers. Start now!</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href={"/login"}><button className="rounded-xl relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-heading rounded-base group bg-linear-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-200 dark:focus:ring-cyan-800">
            <span className="  relative px-4 py-2.5 transition-all ease-in duration-75 bg-neutral-primary-soft rounded-base group-hover:bg-transparent group-hover:dark:bg-transparent leading-5">
              Start now
            </span>
          </button></Link>
          <Link href={"/about"}><button className="rounded-xl relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-heading rounded-base group bg-linear-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-200 dark:focus:ring-cyan-800">
            <span className="  relative px-4 py-2.5 transition-all ease-in duration-75 bg-neutral-primary-soft rounded-base group-hover:bg-transparent group-hover:dark:bg-transparent leading-5">
              Read More
            </span>
          </button></Link>
        </div>
      </div>
      <div className="text-white container mx-auto px-5 pb-16 md:pb-28 pt-10 md:pt-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 md:mb-14">Your Supporters can make your day</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
         <div className="item space-y-3 flex flex-col justify-center items-center px-2">
              <img className="bg-slate-800 rounded-full p-2" src="/worker-ezgif.com-effects.gif" width={88} height={88} alt="" />
              <p className="font-bold text-center">Fans want to help</p>
              <p className="text-center text-sm sm:text-base text-slate-300">Your Fans are available for you to help you</p>
            </div>
       <div className="item space-y-3 flex flex-col justify-center items-center px-2">
              <img className="bg-slate-800 rounded-full p-2" src="/dollar-ezgif.com-effects.gif" width={88} height={88} alt="" />
              <p className="font-bold text-center">Fans want to help</p>
              <p className="text-center text-sm sm:text-base text-slate-300">Your Fans are available for you to help you</p>
            </div>
            <div className="item space-y-3 flex flex-col justify-center items-center px-2">
              <img className="bg-slate-800 rounded-full p-2" src="/teamwork-ezgif.com-effects.gif" width={88} height={88} alt="" />
              <p className="font-bold text-center">Fans want to help</p>
              <p className="text-center text-sm sm:text-base text-slate-300">Your Fans are available for you to help you</p>
            </div>
          </div>
      </div>

       {/* <div className=" text-white container mx-auto pb-32 pt-14 flex flex-col items-center justify-center">
          <h2 className=" text-3xl font-bold text-center mb-14">Learn more about us</h2>
          <div className="w-full h-[38vh] sm:h-auto sm:w-[90%] lg:w-[60%] max-w-3xl sm:aspect-video">
            <iframe className="w-full h-full" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen src="" ></iframe>
          </div>

        </div> */}


     
    </>

  );
}
