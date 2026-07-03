export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }

  return (
    <div className="flex items-center gap-1">
      <button onClick={() => onPageChange(page - 1)} disabled={page <= 1} className="px-3 py-2 rounded-lg text-sm font-medium border border-gray-200 dark:border-gray-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer">Prev</button>
      {pages.map((p, i) => (
        p === '...' ? <span key={`dots-${i}`} className="px-2 text-gray-400 dark:text-gray-500">...</span> : (
          <button key={p} onClick={() => onPageChange(p)} className={`w-9 h-9 rounded-lg text-sm font-medium transition-all cursor-pointer ${p === page ? 'bg-orange-500 text-white' : 'border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>{p}</button>
        )
      ))}
      <button onClick={() => onPageChange(page + 1)} disabled={page >= totalPages} className="px-3 py-2 rounded-lg text-sm font-medium border border-gray-200 dark:border-gray-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer">Next</button>
    </div>
  );
}
