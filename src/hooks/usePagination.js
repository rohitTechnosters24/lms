import { useState } from 'react';

export const usePagination = (initialPage = 0, initialLimit = 10) => {
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [total, setTotal] = useState(0);

  const resetPagination = () => {
    setPage(initialPage);
    setLimit(initialLimit);
    setTotal(0);
  };

  return {
    page,
    limit,
    total,
    setPage,
    setLimit,
    setTotal,
    resetPagination,
  };
};

export default usePagination;

