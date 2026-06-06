import {
  HiOutlineArrowSmallLeft,
  HiOutlineArrowSmallRight,
} from "react-icons/hi2";

function Pagination({ currentPage, setCurrentPage, totalArticles, pageSize = 9, hasArticles = true }) {
  const hasNext = hasArticles && (totalArticles === null || totalArticles === undefined || currentPage * pageSize < totalArticles);
  const noArticles = totalArticles !== null && totalArticles !== undefined && totalArticles === 0;

  if (noArticles) return null;

  return (
    <div className="pagination">
      <button
        className="page-arrow"
        disabled={currentPage === 1}
        onClick={() => {
          if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
          }
        }}
        aria-label="Previous page"
      >
        <HiOutlineArrowSmallLeft />
      </button>

      <div className="page-indicator">
        <span className="current-page">{currentPage}</span>
      </div>

      <button
        className="page-arrow"
        disabled={!hasNext}
        onClick={() => setCurrentPage(currentPage + 1)}
        aria-label="Next page"
      >
        <HiOutlineArrowSmallRight />
      </button>
    </div>
  );
}

export default Pagination;
