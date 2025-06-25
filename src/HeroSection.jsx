import ArrowButton from "./ArrowButton";
import Button from "./Button";
import { useEffect, useState } from 'react';

function HeroSection() {

    const [hasLoaded, setHasLoaded] = useState(false);

    useEffect(() => {
      const timeout = setTimeout(() => setHasLoaded(true), 50); // small delay for smoothness
      return () => clearTimeout(timeout);
    }, []);


    return (
        <div className="px-site w-full flex flex-col gap-11 items-center justify-center pb-20 lg:pb-28 2xl:pb-40 pt-12 lg:pt-16 2xl:pt-28">
            <div className="flex flex-col gap-4 lg:gap-4 2xl:gap-5 w-full lg:w-4/5 2xl:w-3/5">
                <div className={`flex flex-col items-center w-full gap-2 transition-all duration-1000 transform ${hasLoaded ? 'opacity-100 translate-y-0 blur-0 scale-100' : 'opacity-0 translate-y-4 blur-sm scale-90'}`}>
                    <img className="rounded-full w-14 h-14 lg:w-16 lg:h-16 2xl:w-24 2xl:h-24 shadow-lg" src="/prof-pic.png"></img>
                    <div className="text-base lg:text-lg text-neutral-700">Jordan Brittain</div>
                </div>
            <h1 className={`font-display w-full self-center text-neutral-950 font-bold lg:font-semibold text-3xl lg:text-6xl lg:leading-tight leading-tight 2xl:text-7xl 2xl:leading-tight text-center transition-all duration-1000 transform ${hasLoaded ? 'opacity-100 translate-y-0 blur-0 scale-100 delay-300' : 'opacity-0 translate-y-4 blur-sm scale-90'}`}>
            End-to-end product designer specializing in enterprise software & design systems.
            </h1>
            <p className={`text-lg leading-normal lg:leading-normal lg:text-xl text-zinc-700 text-center w-full 2xl:pt-2 transition-all duration-1000 transform ${hasLoaded ? 'opacity-100 translate-y-0 blur-0 scale-100 delay-700' : 'opacity-0 translate-y-4 blur-sm scale-90'}`}>Currently designing software at Siemens Digital Industries. 🌿 💡 🚀</p>
            </div>


            

        </div>
    );
}

export default HeroSection;

