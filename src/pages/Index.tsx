import { useState, useCallback } from "react";
import { useProducts, defaultFilters, type ProductFilters } from "@/hooks/useProducts";
import ProductCard from "@/components/catalog/ProductCard";
import SearchBar from "@/components/catalog/SearchBar";
import FiltersSidebar from "@/components/catalog/FiltersSidebar";
import SortSelect from "@/components/catalog/SortSelect";
import Pagination from "@/components/catalog/Pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { ShoppingBag, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { AddProductDialog } from "@/components/catalog/AddProductDialog";
import { useAuth } from "@/context/AuthContext";

const Index = () => {
  const { user, logout } = useAuth();
  const [filters, setFilters] = useState<ProductFilters>(defaultFilters);
  const { data, isLoading } = useProducts(filters);

  const updateFilters = useCallback((updates: Partial<ProductFilters>) => {
    setFilters((prev) => ({ ...prev, ...updates }));
  }, []);

  const activeFilterCount = [
    filters.category,
    filters.priceMin > 0,
    filters.priceMax < 10000,
    filters.ratingMin > 0,
    filters.inStock,
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-6 w-6 text-primary" />
            <h1 className="font-heading text-xl font-bold text-foreground">StoreFront</h1>
          </div>
          <div className="hidden w-full max-w-md px-8 md:block">
            <SearchBar value={filters.search} onChange={(search) => updateFilters({ search, page: 1 })} />
          </div>

          <div className="flex items-center gap-2">
            <SortSelect value={filters.sort} onChange={(sort) => updateFilters({ sort, page: 1 })} />

            {user ? (
              <>
                <AddProductDialog />
                <Button variant="ghost" size="sm" onClick={() => window.location.href = '/orders'}>
                  My Orders
                </Button>
                <Button variant="ghost" size="sm" onClick={logout}>
                  Logout ({user.name})
                </Button>
              </>
            ) : (
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => window.location.href = '/login'}>
                  Login
                </Button>
                <Button size="sm" onClick={() => window.location.href = '/register'}>
                  Register
                </Button>
              </div>
            )}
          </div>
        </div>
        {/* Mobile search */}
        <div className="border-t border-border px-4 pb-3 pt-1 md:hidden">
          <SearchBar value={filters.search} onChange={(search) => updateFilters({ search, page: 1 })} />
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <div className="hidden w-56 shrink-0 lg:block">
            <FiltersSidebar filters={filters} onFilterChange={updateFilters} />
          </div>

          {/* Mobile filter sheet */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 gap-2 shadow-lg lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                    {activeFilterCount}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 overflow-y-auto">
              <div className="pt-6">
                <FiltersSidebar filters={filters} onFilterChange={updateFilters} />
              </div>
            </SheetContent>
          </Sheet>

          {/* Main content */}
          <main className="flex-1">
            {/* Results header */}
            <div className="mb-6 flex items-center justify-between">
              <p className="font-body text-sm text-muted-foreground">
                {isLoading ? (
                  "Loading…"
                ) : (
                  <>
                    <span className="font-semibold text-foreground">{data?.total ?? 0}</span>{" "}
                    products found
                  </>
                )}
              </p>
              {activeFilterCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setFilters(defaultFilters)}
                  className="gap-1 font-body text-xs text-muted-foreground"
                >
                  <X className="h-3 w-3" />
                  Clear filters
                </Button>
              )}
            </div>

            {/* Product grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="space-y-3">
                    <Skeleton className="aspect-square w-full rounded-lg" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))}
              </div>
            ) : data?.products.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <ShoppingBag className="mb-4 h-12 w-12 text-muted-foreground/30" />
                <h2 className="font-heading text-lg font-semibold text-foreground">No products found</h2>
                <p className="mt-1 font-body text-sm text-muted-foreground">
                  Try adjusting your search or filters
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {data?.products.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {data && data.totalPages > 1 && (
              <div className="mt-8">
                <Pagination
                  page={filters.page}
                  totalPages={data.totalPages}
                  onPageChange={(page) => updateFilters({ page })}
                />
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Index;
