interface ItemsPerPageSelectorProps {
  currentValue: number;
  onValueChange: (value: number) => void;
  options?: number[];
}

export default function ItemsPerPageSelector({ 
  currentValue, 
  onValueChange, 
  options = [5, 10, 20, 50] 
}: ItemsPerPageSelectorProps) {
  return (
    <div className="flex items-center gap-3">
      <label className="text-sm font-medium text-gray-700">
        عرض
      </label>
      <select
        className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        value={currentValue}
        onChange={(e) => onValueChange(Number(e.target.value))}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option} منتج
          </option>
        ))}
      </select>
      <span className="text-sm text-gray-600">في الصفحة</span>
    </div>
  );
}
