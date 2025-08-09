"use client";

import { useProducts } from "@/hooks/useProducts";
import ProductFilters from "@/components/ProductFilters";
import ProductGrid from "@/components/ProductGrid";
import ProductPagination from "@/components/ProductPagination";
import ErrorMessage from "@/components/ErrorMessage";
import ItemsPerPageSelector from "@/components/ItemsPerPageSelector";

export default function ProductsPage() {
  const {
    products,
    paginationData,
    currentPage,
    itemsPerPage,
    productFilters,
    isLoading,
    error,
    updateFilters,
    changePage,
    changeItemsPerPage,
    resetFilters,
    refetch,
  } = useProducts(10); // بداية بـ 10 عناصر في الصفحة

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* عنوان الصفحة */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">المنتجات</h1>
          <p className="text-gray-600">اكتشف مجموعتنا المتنوعة من المنتجات عالية الجودة</p>
        </div>

        {/* رسالة الخطأ */}
        <ErrorMessage error={error} onRetry={refetch} />

        {/* الفلاتر */}
        <ProductFilters 
          filters={productFilters} 
          onFiltersChange={updateFilters}
          onResetFilters={resetFilters}
        />

        {/* اختيار عدد العناصر في الصفحة */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-sm text-gray-600">
            {products.length > 0 && (
              <>
                عرض {((currentPage - 1) * itemsPerPage) + 1} إلى {Math.min(currentPage * itemsPerPage, paginationData?.totalItems || 0)} 
                من {paginationData?.totalItems || 0} منتج
              </>
            )}
          </div>
          <ItemsPerPageSelector
            currentValue={itemsPerPage}
            onValueChange={changeItemsPerPage}
          />
        </div>

        {/* عرض المنتجات */}
        <ProductGrid products={products} isLoading={isLoading} />

        {/* التصفح */}
        <ProductPagination
          paginationData={paginationData}
          currentPage={currentPage}
          onPageChange={changePage}
        />
      </div>
    </div>
  );
}
