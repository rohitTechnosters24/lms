import {useState} from "react";

export const usePagination = () =>{
    const [page, setPage] = useState(0)
    const [limit, setLimit] = useState(10)
    const [total, setTotal] = useState(0)

    const handlePageChange = (newPage) => {
        setPage(newPage);
    };

    const handleLimitChange = (newLimit) => {
        setLimit(newLimit);
        setPage(0); // Reset to first page when changing limit
    };

    return {
        page,
        limit,
        total,
        setPage: handlePageChange,
        setLimit: handleLimitChange,
        setTotal
    }
}