import { PaginationData } from "@/hooks/useProducts";
import { useTranslations } from 'next-intl';

interface ProductPaginationProps {
  paginationData: PaginationData | null;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function ProductPagination({ 
  paginationData, 
  currentPage, 
  onPageChange 
}: ProductPaginationProps) {
  const t = useTranslations('pagination');
  
  if (!paginationData) return null;

  const { totalPages, hasNextPage, hasPrevPage, nextPage, prevPage } = paginationData;

  // إنشاء مصفوفة أرقام الصفحات للعرض
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      // إذا كان العدد الإجمالي للصفحات أقل من أو يساوي الحد الأقصى، اعرض كل الصفحات
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // خوارزمية ذكية لعرض الصفحات
      if (currentPage <= 3) {
        // إذا كنا في الصفحات الأولى
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        // إذا كنا في الصفحات الأخيرة
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        // إذا كنا في المنتصف
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  return (
    <div className="flex flex-col items-center gap-4 mt-8">
      {/* معلومات الصفحة */}
      <div className="text-sm text-gray-600">
        {t('page')} {currentPage} {t('of')} {totalPages} 
        {paginationData.totalItems && (
          <>
            <span className="mx-2">•</span>
            <span>{t('total')} {paginationData.totalItems} {t('items')}</span>
          </>
        )}
      </div>

      {/* أزرار التنقل */}
      <div className="flex items-center gap-2">
        {/* زر الصفحة السابقة */}
        {hasPrevPage && prevPage && (
          <button
            onClick={() => onPageChange(prevPage)}
            className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!hasPrevPage}
          >
            ← {t('previous')}
          </button>
        )}

        {/* أرقام الصفحات */}
        <div className="flex items-center gap-1">
          {getPageNumbers().map((page, index) => (
            <div key={index}>
              {page === '...' ? (
                <span className="px-3 py-2 text-gray-500">...</span>
              ) : (
                <button
                  onClick={() => onPageChange(page as number)}
                  className={`px-3 py-2 border rounded-md transition-colors ${
                    currentPage === page
                      ? 'bg-blue-500 text-white border-blue-500'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              )}
            </div>
          ))}
        </div>

        {/* زر الصفحة التالية */}
        {hasNextPage && nextPage && (
          <button
            onClick={() => onPageChange(nextPage)}
            className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!hasNextPage}
          >
            {t('next')} →
          </button>
        )}
      </div>
    </div>
  );
}
