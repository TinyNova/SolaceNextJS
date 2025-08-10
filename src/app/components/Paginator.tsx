import React from 'react';

type PaginatorProps = {
  offset: number;
  limit: number;
  total: number;
  onPageChange: (newOffset: number, newLimit: number) => void;
};

export default function Paginator({
  offset,
  limit,
  total,
  onPageChange,
}: PaginatorProps) {
  const currentPage = Math.floor(offset / limit) + 1;
  const totalPages = Math.ceil(total / limit);

  const goToPage = (page: number) => {
    const newOffset = (page - 1) * limit;
    console.log('newOffset:', newOffset);
    onPageChange(newOffset, limit);
  };

  if (totalPages <= 1) return null;

  // Show up to 5 page numbers, with ellipsis if needed
  const getPageNumbers = () => {
    const pages = [];
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, currentPage + 2);

    if (currentPage <= 3) end = Math.min(5, totalPages);
    if (currentPage >= totalPages - 2) start = Math.max(1, totalPages - 4);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <nav className='flex items-center justify-center gap-2 mt-6'>
      <button
        className='px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50'
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Prev
      </button>
      {getPageNumbers().map((page) => (
        <button
          key={page}
          className={`px-3 py-1 rounded ${
            page === currentPage
              ? 'bg-brand/60 text-white'
              : 'bg-brand/20 hover:bg-gray-300'
          }`}
          onClick={() => goToPage(page)}
        >
          {page}
        </button>
      ))}
      <button
        className='px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50'
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </nav>
  );
}
