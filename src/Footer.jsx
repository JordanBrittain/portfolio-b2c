import ArrowButton from "./ArrowButton";
import { Link } from "react-router-dom";

function Footer() {
    return <footer className="bg-neutral-100 pt-6 lg:pt-0 pb-32 lg:pb-0 w-full flex flex-col lg:flex-row justify-between items-start lg:items-end 2xl:items-center">

<div className="flex flex-col lg:w-auto w-full lg:flex-row">

        <div className="flex flex-col lg:-translate-x-4 gap-2 py-4 lg:py-14 2xl:py-20 lg:border-r border-neutral-300 px-10 lg:px-24 2xl:px-40">
        <div className="text-sm lg:text-base text-neutral-500 py-2 border-neutral-300 w-full">See more</div>
    <div className="flex flex-col gap-2">
    <Link to="/">
    <p className="text-lg text-neutral-900 hover:text-primary-700 transition-all">Work</p>
    </Link>
    <Link to="/about">
    <p className="text-lg text-neutral-900 hover:text-primary-700 transition-all">About</p>
    </Link>
    </div>
    </div>

    <div className="flex flex-col gap-2 py-4 lg:py-14 2xl:py-20 lg:-translate-x-4 lg:border-r border-neutral-300 px-10 lg:px-24 2xl:px-40">
    <div className="text-sm lg:text-base text-neutral-500 py-2 pr-12 border-neutral-300 w-full">Get in touch</div>
    <div className="flex flex-col gap-2">
    <a href="mailto:jordan.brittain@gmail.com"><p className="text-lg text-neutral-900 hover:text-primary-700 transition-all">jordan.brittain@gmail.com</p></a>
    <a href="https://www.linkedin.com/in/jordan-brittain-8070a8a4/" target="_blank"><p className="text-lg text-neutral-900 hover:text-primary-700 transition-all">LinkedIn</p></a>
    </div>
    </div>

    </div>

    <div className="flex flex-col 2xl:border-l self-stretch justify-center 2xl:border-neutral-300 px-28 2xl:px-40">
    <div className="rotate-180 hidden lg:flex"><ArrowButton destination="#nav"/></div>
    </div>

    
    </footer>;
    
    }
    
    export default Footer;