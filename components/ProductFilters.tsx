import { useState, useEffect } from "react";
import { ProductFilters as ProductFiltersType } from "@/services/product.service";
import { categoryService } from "@/services/category.service";
import { brandService } from "@/services/brand.service";
import { Category } from "@/services/category.service";
import { Brand } from "@/services/brand.service";

interface ProductFiltersProps {
  filters: ProductFiltersType;
  onFiltersChange: (filters: Partial<ProductFiltersType>) => void;
  onResetFilters: () => void;
}

export default function ProductFilters({ filters, onFiltersChange, onResetFilters }: ProductFiltersProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(false);
  const [isLoadingBrands, setIsLoadingBrands] = useState(false);

  // جلب الفئات والماركات
  useEffect(() => {
    const fetchCategories = async () => {
      setIsLoadingCategories(true);
      try {
        const data = await categoryService.getCategories();
        setCategories(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setIsLoadingCategories(false);
      }
    };

    const fetchBrands = async () => {
      setIsLoadingBrands(true);
      try {
        const data = await brandService.getBrands();
        setBrands(data);
      } catch (error) {
        console.error("Error fetching brands:", error);
      } finally {
        setIsLoadingBrands(false);
      }
    };

    fetchCategories();
    fetchBrands();
  }, []);

  const handleFilterChange = (key: keyof ProductFiltersType, value: string | number | undefined) => {
    onFiltersChange({ [key]: value });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">فلاتر المنتجات</h3>
        <button
          onClick={onResetFilters}
          className="text-sm text-red-600 hover:text-red-800 font-medium"
        >
          إعادة تعيين
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* البحث */}
        <div className="xl:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">البحث</label>
          <input
            type="text"
            value={filters.search || ""}
            onChange={(e) => handleFilterChange("search", e.target.value)}
            placeholder="ابحث عن منتج..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* الفئة */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">الفئة</label>
          <select
            value={filters.category || ""}
            onChange={(e) => handleFilterChange("category", e.target.value || undefined)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoadingCategories}
          >
            <option value="">كل الفئات</option>
            {categories.map((category) => (
              <option key={category._id} value={category._id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        {/* الماركة */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">الماركة</label>
          <select
            value={filters.brand || ""}
            onChange={(e) => handleFilterChange("brand", e.target.value || undefined)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoadingBrands}
          >
            <option value="">كل الماركات</option>
            {brands.map((brand) => (
              <option key={brand._id} value={brand._id}>
                {brand.name}
              </option>
            ))}
          </select>
        </div>

        {/* التقييم */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">التقييم</label>
          <select
            value={filters.rating || ""}
            onChange={(e) => handleFilterChange("rating", e.target.value ? Number(e.target.value) : undefined)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">كل التقييمات</option>
            <option value="4">4 نجوم وأكثر</option>
            <option value="3">3 نجوم وأكثر</option>
            <option value="2">2 نجوم وأكثر</option>
            <option value="1">1 نجمة وأكثر</option>
          </select>
        </div>

        {/* السعر الأدنى */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">السعر الأدنى</label>
          <input
            type="number"
            value={filters.minPrice || ""}
            onChange={(e) => handleFilterChange("minPrice", e.target.value ? Number(e.target.value) : undefined)}
            placeholder="0"
            min="0"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* السعر الأقصى */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">السعر الأقصى</label>
          <input
            type="number"
            value={filters.maxPrice || ""}
            onChange={(e) => handleFilterChange("maxPrice", e.target.value ? Number(e.target.value) : undefined)}
            placeholder="1000"
            min="0"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>
    </div>
  );
}
