import React, { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp, Search, ChevronLeft, ChevronRight } from 'lucide-react';

export default function DataTable({ 
  columns, 
  data = [], 
  searchField = '', 
  searchPlaceholder = 'Search records...',
  filterOptions = [], // array of { label, key, value } or function
  filterField = '',
  pageSize = 6
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterValue, setFilterValue] = useState('All');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);

  // Handle Sort Click
  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Filter & Search & Sort pipeline
  const processedData = useMemo(() => {
    let result = [...data];

    // 1. Apply Search
    if (searchQuery && searchField) {
      result = result.filter(item => {
        const val = item[searchField];
        return val ? val.toString().toLowerCase().includes(searchQuery.toLowerCase()) : false;
      });
    }

    // 2. Apply Filter
    if (filterValue !== 'All' && filterField) {
      result = result.filter(item => {
        const val = item[filterField];
        return val ? val.toString().toLowerCase() === filterValue.toLowerCase() : false;
      });
    }

    // 3. Apply Sort
    if (sortConfig.key) {
      result.sort((a, b) => {
        let valA = a[sortConfig.key];
        let valB = b[sortConfig.key];

        // Format to string/number safely
        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();

        if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
        if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [data, searchQuery, searchField, filterValue, filterField, sortConfig]);

  // Pagination logic
  const totalPages = Math.ceil(processedData.length / pageSize) || 1;
  
  // Reset page to 1 if search/filter changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filterValue]);

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return processedData.slice(start, start + pageSize);
  }, [processedData, currentPage, pageSize]);

  return (
    <div className="w-full">
      {/* Table Header actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-6">
        {/* Search */}
        {searchField && (
          <div className="relative w-full sm:max-w-md">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-navy-light/40 border border-slate-700/60 rounded-xl text-slate-100 text-sm font-sans focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-all placeholder:text-slate-500"
            />
          </div>
        )}

        {/* Filter Dropdown */}
        {filterField && filterOptions.length > 0 && (
          <div className="flex gap-2 items-center w-full sm:w-auto shrink-0 justify-end">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider font-sans">Filter By:</span>
            <select
              value={filterValue}
              onChange={(e) => setFilterValue(e.target.value)}
              className="bg-navy border border-slate-700/60 text-slate-200 text-sm font-semibold py-2 px-4 rounded-xl focus:outline-none focus:border-gold/50 transition-all font-sans cursor-pointer"
            >
              <option value="All">All Categories</option>
              {filterOptions.map((opt, idx) => (
                <option key={idx} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Table grid */}
      <div className="w-full overflow-x-auto rounded-2xl border border-slate-700/50 glass">
        <table className="w-full text-left border-collapse font-sans">
          <thead>
            <tr className="bg-navy/80 border-b border-slate-700/60">
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  onClick={() => col.sortable && requestSort(col.key)}
                  className={`px-6 py-4 text-slate-400 text-xs font-semibold uppercase tracking-wider select-none ${col.sortable ? 'cursor-pointer hover:text-white' : ''}`}
                >
                  <div className="flex items-center gap-1">
                    {col.header}
                    {col.sortable && sortConfig.key === col.key && (
                      sortConfig.direction === 'asc' ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/40">
            {paginatedData.length > 0 ? (
              paginatedData.map((row, rowIdx) => (
                <tr key={rowIdx} className="hover:bg-slate-800/10 transition-colors duration-150">
                  {columns.map((col, colIdx) => (
                    <td key={colIdx} className="px-6 py-4 text-slate-300 text-sm">
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="px-6 py-10 text-center text-slate-500 font-sans text-sm">
                  No records match the active filters or query.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Table Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-6">
          <p className="text-xs text-slate-400 font-sans">
            Showing <span className="font-semibold text-white">{Math.min((currentPage - 1) * pageSize + 1, processedData.length)}</span> to <span className="font-semibold text-white">{Math.min(currentPage * pageSize, processedData.length)}</span> of <span className="font-semibold text-white">{processedData.length}</span> entries
          </p>
          <div className="flex gap-2 items-center">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 border border-slate-700/60 hover:border-slate-500 disabled:opacity-30 disabled:hover:border-slate-700 text-slate-200 rounded-lg transition-all focus:outline-none"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm font-semibold font-sans px-3 text-slate-300">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 border border-slate-700/60 hover:border-slate-500 disabled:opacity-30 disabled:hover:border-slate-700 text-slate-200 rounded-lg transition-all focus:outline-none"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
