import { useState } from 'react'
import {
  ChevronDownIcon,
  ChevronsLeftIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsRightIcon,
} from '../icons/Icons'

const PAGE_SIZE_OPTIONS = [10, 20, 50]

function Pagination({ totalRows, rowsPerPage, currentPage, onPageChange, onRowsPerPageChange }) {
  const totalPages = Math.ceil(totalRows / rowsPerPage)

  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-white text-sm text-gray-500">
      <span className="text-xs">{totalRows} rows</span>

      <div className="flex items-center gap-4">
        {/* Rows per page selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs whitespace-nowrap">Rows per page</span>
          <div className="relative">
            <select
              value={rowsPerPage}
              onChange={(e) => onRowsPerPageChange(Number(e.target.value))}
              className="appearance-none bg-white border border-gray-200 text-xs rounded px-2 py-1 pr-6 cursor-pointer outline-none focus:border-primary-600"
            >
              {PAGE_SIZE_OPTIONS.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400">
              <ChevronDownIcon />
            </span>
          </div>
        </div>

        {/* Page info */}
        <span className="text-xs whitespace-nowrap">
          page {currentPage} of {totalPages}
        </span>

        {/* Navigation buttons */}
        <div className="flex items-center gap-1">
          <PaginationBtn onClick={() => onPageChange(1)} disabled={currentPage === 1} aria-label="First page">
            <ChevronsLeftIcon />
          </PaginationBtn>
          <PaginationBtn onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} aria-label="Previous page">
            <ChevronLeftIcon />
          </PaginationBtn>
          <PaginationBtn onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} aria-label="Next page">
            <ChevronRightIcon />
          </PaginationBtn>
          <PaginationBtn onClick={() => onPageChange(totalPages)} disabled={currentPage === totalPages} aria-label="Last page">
            <ChevronsRightIcon />
          </PaginationBtn>
        </div>
      </div>
    </div>
  )
}

function PaginationBtn({ children, disabled, onClick, ...rest }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="w-7 h-7 flex items-center justify-center border border-gray-200 rounded text-gray-400 hover:text-gray-600 hover:border-gray-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      {...rest}
    >
      {children}
    </button>
  )
}

export default Pagination
