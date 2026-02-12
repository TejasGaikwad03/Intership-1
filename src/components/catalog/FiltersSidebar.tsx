import { useCategories, type ProductFilters } from "@/hooks/useProducts";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

interface FiltersSidebarProps {
  filters: ProductFilters;
  onFilterChange: (updates: Partial<ProductFilters>) => void;
}

const FiltersSidebar = ({ filters, onFilterChange }: FiltersSidebarProps) => {
  const { data: categories } = useCategories();

  return (
    <aside className="space-y-6">
      <div>
        <h3 className="mb-3 font-heading text-sm font-semibold text-foreground">Category</h3>
        <div className="space-y-1">
          <button
            onClick={() => onFilterChange({ category: "", page: 1 })}
            className={`w-full rounded-md px-3 py-2 text-left font-body text-sm transition-colors ${
              !filters.category
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            }`}
          >
            All Categories
          </button>
          {categories?.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onFilterChange({ category: cat.id, page: 1 })}
              className={`w-full rounded-md px-3 py-2 text-left font-body text-sm transition-colors ${
                filters.category === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="mb-3 font-heading text-sm font-semibold text-foreground">Price Range</h3>
        <div className="space-y-3">
          <Slider
            min={0}
            max={2000}
            step={10}
            value={[filters.priceMin, filters.priceMax]}
            onValueChange={([min, max]) =>
              onFilterChange({ priceMin: min, priceMax: max, page: 1 })
            }
          />
          <div className="flex justify-between font-body text-xs text-muted-foreground">
            <span>${filters.priceMin}</span>
            <span>${filters.priceMax}</span>
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="mb-3 font-heading text-sm font-semibold text-foreground">Min Rating</h3>
        <Slider
          min={0}
          max={5}
          step={0.5}
          value={[filters.ratingMin]}
          onValueChange={([val]) => onFilterChange({ ratingMin: val, page: 1 })}
        />
        <span className="mt-1 block font-body text-xs text-muted-foreground">
          {filters.ratingMin}+ stars
        </span>
      </div>

      <Separator />

      <div className="flex items-center justify-between">
        <Label htmlFor="in-stock" className="font-heading text-sm font-semibold">
          In Stock Only
        </Label>
        <Switch
          id="in-stock"
          checked={filters.inStock}
          onCheckedChange={(checked) => onFilterChange({ inStock: checked, page: 1 })}
        />
      </div>
    </aside>
  );
};

export default FiltersSidebar;
