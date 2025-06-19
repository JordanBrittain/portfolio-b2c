function CaseHero({title, overline, subhead, image}) {
return (
<div className="w-full pt-8 pb-14 lg:pt-20 2xl:pt-32 lg:pb-32 flex flex-col items-center px-site">
    <div className="flex w-full flex-col gap-14 lg:gap-0 lg:flex-row">
        <div className="w-full lg:w-2/5 flex pr-0 lg:pr-32 -translate-y-4 gap-4 flex-col justify-center">
            <div className="text-base lg:text-base 2xl:text-lg text-neutral-500">{overline}</div>
    <h1 className="font-display text-4xl lg:text-5xl 2xl:text-7xl font-semibold w-full text-slate-950">{title}</h1>
    <div className="text-lg 2xl:text-xl 2xl:leading-8 font-normal text-neutral-950 w-full">{subhead}</div>
    </div>
    <div className="w-full lg:w-3/5 -order-1 lg:order-1 bg-cover bg-center shadow-lg border border-neutral-100 rounded aspect-3/2" style={{ backgroundImage: `url(${image})` }}></div>
        
    </div>
</div>
);
};

export default CaseHero;