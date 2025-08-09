import { useState, useEffect, useCallback, useMemo } from "react";
import { productService, type Product, type ProductFilters, type ProductResponse } from "@/services/product.service";

export type PaginationData = {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  nextPage: number | null;
  prevPage: number | null;
};

export const useProducts = (initialLimit: number = 10) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [paginationData, setPaginationData] = useState<PaginationData | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(initialLimit);
  const [productFilters, setProductFilters] = useState<ProductFilters>({
    category: "",
    brand: "",
    rating: undefined,
    minPrice: undefined,
    maxPrice: undefined,
    search: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // بناء query string باستخدام useMemo لمنع إعادة الحساب بدون داعي
  const queryString = useMemo(() => {
    let query = `?page=${currentPage}&limit=${itemsPerPage}`;

    if (productFilters.category) query += `&category=${productFilters.category}`;
    if (productFilters.brand) query += `&brand=${productFilters.brand}`;
    if (productFilters.rating) query += `&ratingsAverage[gte]=${productFilters.rating}`;
    if (productFilters.minPrice) query += `&price[gte]=${productFilters.minPrice}`;
    if (productFilters.maxPrice) query += `&price[lte]=${productFilters.maxPrice}`;
    if (productFilters.search) query += `&title[regex]=${productFilters.search}&title[options]=i`;

    return query;
  }, [currentPage, itemsPerPage, productFilters]);

  // جلب البيانات باستخدام useCallback
  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response: ProductResponse = await productService.getProducts(
        productFilters,
        currentPage,
        itemsPerPage
      );
      
      setProducts(response.data);
      setPaginationData(response.paginationResulte);
    } catch (err: any) {
      setError(err.response?.data?.message || "حدث خطأ أثناء جلب البيانات");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, itemsPerPage, productFilters]);

  // تحديث الفلاتر
  const updateFilters = useCallback((newFilters: Partial<ProductFilters>) => {
    setProductFilters(prev => ({ ...prev, ...newFilters }));
    setCurrentPage(1); // إعادة تعيين الصفحة عند تغيير الفلاتر
  }, []);

  // تغيير الصفحة
  const changePage = useCallback((pageNumber: number) => {
    setCurrentPage(pageNumber);
  }, []);

  // تغيير عدد العناصر في الصفحة
  const changeItemsPerPage = useCallback((newLimit: number) => {
    setItemsPerPage(newLimit);
    setCurrentPage(1); // إعادة تعيين الصفحة عند تغيير الحد
  }, []);

  // إعادة تعيين الفلاتر
  const resetFilters = useCallback(() => {
    setProductFilters({
      category: "",
      brand: "",
      rating: undefined,
      minPrice: undefined,
      maxPrice: undefined,
      search: "",
    });
    setCurrentPage(1);
  }, []);

  // إعادة جلب البيانات
  const refetch = useCallback(() => {
    fetchProducts();
  }, [fetchProducts]);

  // جلب البيانات عند تغيير queryString
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return {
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
  };
};
