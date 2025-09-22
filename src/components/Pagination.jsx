function Pagination({ totalUsers, usersPerPage, currentPage, onPageChange }) {
  const totalPages = Math.ceil(totalUsers / usersPerPage);

  return (
    <div style={{ margin: "15px 0" }}>
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Prev
      </button>

      <span style={{ margin: "0 10px" }}>
        Page {currentPage} of {totalPages}
      </span>

      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
      </button>

      <select
        value={usersPerPage}
        onChange={(e) => onPageChange(1, Number(e.target.value))}
        style={{ marginLeft: "15px" }}
      >
        <option value={10}>10</option>
        <option value={25}>25</option>
        <option value={50}>50</option>
        <option value={100}>100</option>
      </select>
    </div>
  );
}

export default Pagination;
