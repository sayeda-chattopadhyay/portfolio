import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const ViewMore = () => {
  return (
    <div className="flex justify-center">
      <Link
        href="/projects"
        className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#803363] text-[#803363] font-semibold text-sm tracking-wide hover:bg-[#803363] hover:text-white transition-all duration-300 dark:text-white/80 dark:border-white/50 dark:hover:bg-white dark:hover:text-[#803363]"
      >
        View All Projects
        <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </div>
  );
};

export default ViewMore;
