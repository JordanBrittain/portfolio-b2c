import FlagIcon from "./FlagIcon";
import MountainIcon from "./MountainIcon";
import RoleIcon from "./RoleIcon";

function CSDetailsSection({ challenge, goal, role }) {
  return (
    <div className="px-site py-20 lg:py-32 2xl:py-56 flex flex-col md:flex-row justify-center gap-12 bg-neutral-900">
      <div className="w-full lg:max-w-lg bg-neutral-800 rounded-lg bg-opacity-60 border border-neutral-700 shadow-lg transition-all duration-600 group lg:hover:-translate-y-2 lg:hover:shadow-neutral-800 lg:hover:shadow-xl lg:hover:bg-opacity-100">
        <div className="flex flex-row gap-4 py-4 px-8 border-b border-neutral-700 group-hover:fill-neutral-100 transition-all duration-400 fill-neutral-100">
          <MountainIcon />
          <div className="font-semibold text-lg text-neutral-100 group-hover:text-neutral-100 transition-all duration-600">
            The Challenge
          </div>
        </div>

        <div className="text-lg leading-relaxed font-regular px-8 py-6 pb-8 text-neutral-300 group-hover:text-neutral-100 transition-all duration-600">
          {challenge}
        </div>
      </div>

      <div className="w-full lg:max-w-lg bg-neutral-800 rounded-lg bg-opacity-60 border border-neutral-700 shadow-lg transition-all duration-600 group hover:-translate-y-2 lg:hover:shadow-neutral-800 lg:hover:shadow-xl lg:hover:bg-opacity-100">
        <div className="flex flex-row gap-4 py-4 px-8 border-b border-neutral-700 group-hover:fill-neutral-100 transition-all duration-400 fill-neutral-100">
          <FlagIcon />
          <div className="font-semibold text-lg text-neutral-100 group-hover:text-neutral-100 transition-all duration-600">
            The Goal
          </div>
        </div>

        <div className="text-lg leading-relaxed font-regular px-8 py-6 pb-8 text-neutral-300 group-hover:text-neutral-100 transition-all duration-600">
          {goal}
        </div>
      </div>

      <div className="w-full lg:max-w-lg bg-neutral-800 rounded-lg bg-opacity-60 border border-neutral-700 shadow-lg transition-all duration-600 group lg:hover:-translate-y-2 lg:hover:shadow-neutral-800 hover:shadow-xl lg:hover:bg-opacity-100">
        <div className="flex flex-row gap-4 py-4 px-8 border-b border-neutral-700 group-hover:fill-neutral-100 transition-all duration-400 fill-neutral-100">
          <RoleIcon />
          <div className="font-semibold text-lg text-neutral-100 group-hover:text-neutral-100 transition-all duration-600">
            My Role
          </div>
        </div>

        <div className="text-lg leading-relaxed font-regular px-8 py-6 pb-8 text-neutral-300 group-hover:text-neutral-100 transition-all duration-600">
          {role}
        </div>
      </div>
    </div>
  );
}

export default CSDetailsSection;
