import "./pagination.css";

const Pagination = ({ pages, currentPage, setCurrentPage }) => {
  const generatePages = [];
  for (let i = 1; i <= pages; i++) {
    generatePages.push(i);
  }

  const handlePrevious = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < pages) setCurrentPage(currentPage + 1);
  };

  return (
    <div className="pagination">
      <div
        onClick={handlePrevious}
        className={currentPage === 1 ? "hidden" : "page previous"}
        disabled
      >
        Previous
      </div>
      {generatePages.map((page) => (
        <div
          onClick={() => setCurrentPage(page)}
          className={`page ${currentPage === page ? "active" : ""}`}
          key={page}
        >
          {page}
        </div>
      ))}
      <div
        onClick={handleNext}
        className={currentPage >= pages ? "hidden" : "page next"}
      >
        Next
      </div>
    </div>
  );
};

export default Pagination;
