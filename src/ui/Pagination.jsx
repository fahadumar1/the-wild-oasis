import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import { useSearchParams } from "react-router";

const PaginationButton = ({ active, children, ...props }) => (
  <button
    type="button"
    className={`flex items-center justify-center gap-[0.4rem] rounded-sm border-none px-[1.2rem] py-[0.6rem] text-sm font-medium transition-all duration-300 enabled:hover:bg-brand-600 enabled:hover:text-brand-50 has-[span:first-child]:pr-[0.4rem] has-[span:last-child]:pl-[0.4rem] ${
      active ? "bg-brand-600 text-brand-50" : "bg-grey-50"
    }`}
    {...props}
  >
    {children}
  </button>
);

const PAGE_SIZE = 10;
const Pagination = ({ count }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page") || 1);
  const pageCount = Math.ceil(count / PAGE_SIZE);

  if (pageCount <= 1) return null;

  const from = (currentPage - 1) * PAGE_SIZE + 1;
  const to = Math.min(currentPage * PAGE_SIZE, count);
  const nextPage = () => {
    const next = currentPage === pageCount ? currentPage : currentPage + 1;
    searchParams.set(next);
    setSearchParams(searchParams);
  };
  const prevPage = () => {
    const prev = currentPage === 1 ? currentPage : currentPage - 1;
    searchParams.set(prev);
    setSearchParams(searchParams);
  };

  return (
    <div className="flex w-full items-center justify-between">
      <p className="ml-[0.8rem] text-sm [&_span]:font-semibold">
        Showing <span className="text-base">{from}</span> to{" "}
        <span className="text-base">{to}</span> of <span>{count}</span> results
      </p>

      <div className="flex gap-[0.6rem]">
        <PaginationButton
          onClick={() => prevPage()}
          disabled={currentPage === 1}
        >
          <HiChevronLeft /> <span>Previous</span>
        </PaginationButton>

        <PaginationButton
          onClick={() => nextPage()}
          disabled={currentPage === pageCount}
        >
          <span>Next</span> <HiChevronRight />
        </PaginationButton>
      </div>
    </div>
  );
};

export default Pagination;
