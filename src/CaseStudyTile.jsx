import { Link } from "react-router-dom";
import Button from "./Button";

function CaseStudyTile({ imgSrc, title, overline, target }) {
  return (
    <div className="w-full">
    <Link to={target}>
    <div className="flex flex-col py-4 lg:py-6 2xl:py-12 gap-4 lg:hover:bg-slate-100 transition-all px-8 lg:px-6 2xl:px-12 rounded duration-500 group">
              
                <div className="aspect-4/3 w-full rounded-lg border border-slate-200 overflow-hidden">
      <img
      className="lg:group-hover:scale-110 animate transition-all duration-500"
        src={imgSrc}
      ></img>
      </div>
      <div className="flex flex-row items-baseline justify-between">
        <div className="flex flex-col gap-0 lg:gap-1 pt-0 lg:pt-4">
      
        <div className="text-lg lg:text-xl text-slate-950 font-semibold">{title}</div>
        <div className="text-base text-neutral-500 font-normal">{overline}</div>
      
        </div>
        <div className="opacity-0 hidden 2xl:flex lg:group-hover:opacity-100 text-base text-primary-500 transition-all duration-500">View Case Study →</div>
        </div>


     
    </div>
    </Link>
    </div>
  );
}

export default CaseStudyTile;
