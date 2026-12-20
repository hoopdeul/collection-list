export const getTotalPages = (total: number, pageSize: number) => Math.max(1, Math.ceil(total / pageSize));

export const getNextPage = (currentPage: number, totalPages: number) =>
  currentPage < totalPages ? currentPage + 1 : currentPage;

export const getPrevPage = (currentPage: number) => (currentPage > 1 ? currentPage - 1 : currentPage);

export const clampPage = (page: number, totalPages: number) => Math.min(Math.max(1, page), totalPages);
