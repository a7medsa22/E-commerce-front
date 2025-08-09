import { Product } from "@/services/product.service";
import ProductCard from "./ProductCard";
import LoadingSpinner from "./LoadingSpinner";

interface ProductGridProps {
  products: Product[];
  isLoading: boolean;
}

export default function ProductGrid({ products, isLoading }: ProductGridProps) {
  if (isLoading) {
    return <LoadingSpinner size="lg" text="جاري تحميل المنتجات..." />;
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg mb-2">لم يتم العثور على منتجات</div>
        <div className="text-gray-400 text-sm">
          جرب تغيير الفلاتر أو البحث عن منتجات أخرى
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
