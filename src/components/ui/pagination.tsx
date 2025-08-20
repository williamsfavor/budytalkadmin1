import { ChevronRight, ChevronLeft } from "lucide-react";

interface PaginationProps {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  isLoading: boolean;
  onPageChange: (page: number) => void;
}

export default function PaginationComponent({
  total,
  page,
  limit,
  totalPages,
  isLoading,
  onPageChange,
}: PaginationProps) {

  // const dispatch =useDispatch<AppDispatch>();
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      onPageChange(newPage);
    }
  };

  return (
    <div className="flex items-center justify-between px-4 py-2 text-sm text-gray-600">
      {isLoading ? (
        <span className="px-16 py-4 loading rounded-full">

        </span>
      ) : (
        <span>
          Showing {(page - 1) * limit + 1}-
          {Math.min(page * limit, total)} of {total}
        </span>
      )}
      <div className="flex items-center space-x-2">
        <button
          className="px-3 py-1 text-primary hover:bg-primary/10 rounded-2xl justify-center cursor-pointer flex items-center disabled:bg-gray-300 disabled:cursor-not-allowed"
          onClick={() => handlePageChange(page - 1)}
          disabled={isLoading || page === 1}
        >
          <ChevronLeft />
          <span>Previous</span>
        </button>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            className={`px-3 py-1 rounded cursor-pointer ${
              page === i + 1 ? "bg-purple-600 text-white" : "hover:bg-gray-200"
            } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
            onClick={() => handlePageChange(i + 1)}
            disabled={isLoading}
          >
            {i + 1}
          </button>
        ))}
        <button
          className="px-3 py-1 text-primary flex hover:bg-primary/10 rounded-2xl cursor-pointer justify-center items-center disabled:bg-gray-300 disabled:cursor-not-allowed"
          onClick={() => handlePageChange(page + 1)}
          disabled={isLoading || page === totalPages}
        >
          <span>Next</span>
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}