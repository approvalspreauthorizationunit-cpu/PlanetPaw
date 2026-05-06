import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  fetchActiveProducts,
  toFrontendProduct,
} from "../lib/DropShippingService";
import { Product } from "../data/products";
import ProductCard from "../components/ProductCard";
import { LayoutGrid, List } from "lucide-react";

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [products, setProducts] = useState<Product[]>([]);

  const categoryFilter = searchParams.get("category") || "All";
  const sortOption = searchParams.get("sort") || "featured";

  const categories = ["All", "Kitchen", "Personal Care", "Pet", "Essentials"];

  useEffect(() => {
    fetchActiveProducts().then((prods) =>
      setProducts(prods.map((p) => toFrontendProduct(p) as any)),
    );
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (categoryFilter !== "All") {
      filtered = filtered.filter((p) => p.category === categoryFilter);
    }

    if (searchQuery.trim()) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    switch (sortOption) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "highest-rated":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "featured":
      default:
        // Keep default order from data
        break;
    }

    return filtered;
  }, [products, categoryFilter, sortOption, searchQuery]);

  return (
    <div className="pt-24 md:pt-32 pb-16 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto animate-in fade-in">
      <div
        className={`flex flex-col md:flex-row justify-between items-start md:items-end gap-2 md:gap-8 sticky top-[68px] md:top-[80px] z-20 bg-soft-cream/95 backdrop-blur -mx-4 px-4 md:mx-0 md:px-0 transition-all duration-300 ${isScrolled ? "py-3 shadow-md md:shadow-sm mb-4 md:mb-8" : "py-3 md:py-4 mb-6 md:mb-12"}`}
      >
        <div
          className={`w-full md:w-auto transition-all duration-300 overflow-hidden ${isScrolled ? "max-h-0 opacity-0 mb-0 md:max-w-0" : "max-h-40 opacity-100 mb-2 md:mb-0 md:max-w-xl"}`}
        >
          <h1 className="font-serif font-bold text-gray-900 mb-3 md:mb-6 text-2xl sm:text-3xl md:text-4xl whitespace-nowrap">
            Shop Eco Essentials
          </h1>
          <div className="flex overflow-x-auto pb-1 -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap gap-2 md:gap-2 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() =>
                  setSearchParams((prev) => {
                    prev.set("category", cat);
                    return prev;
                  })
                }
                className={`whitespace-nowrap px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm rounded-full font-medium transition-colors flex-shrink-0 ${
                  categoryFilter === cat
                    ? "bg-green-dark text-white"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-green-mid hover:text-green-dark"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`flex flex-row gap-2 w-full transition-all duration-300 ${isScrolled ? "md:w-full" : "md:w-auto"} mt-2 md:mt-0`}
        >
          <div
            className={`flex shrink-0 border border-gray-200 overflow-hidden bg-white transition-all ${
              isScrolled ? "rounded-lg md:rounded-xl" : "rounded-xl"
            }`}
          >
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 md:p-2 transition-colors ${viewMode === "grid" ? "bg-green-100 text-green-dark" : "text-gray-500 hover:bg-gray-50"}`}
              aria-label="Grid view"
            >
              <LayoutGrid
                size={isScrolled ? 16 : 20}
                className="md:w-5 md:h-5"
              />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 md:p-2 transition-colors ${viewMode === "list" ? "bg-green-100 text-green-dark" : "text-gray-500 hover:bg-gray-50"}`}
              aria-label="List view"
            >
              <List size={isScrolled ? 16 : 20} className="md:w-5 md:h-5" />
            </button>
          </div>

          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`flex-1 min-w-0 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-mid transition-all ${
              isScrolled
                ? "px-3 py-1.5 text-xs rounded-lg md:px-4 md:py-2 md:text-sm md:rounded-xl"
                : "px-3 py-1.5 md:px-4 md:py-2 text-sm md:text-base rounded-xl"
            }`}
          />

          <select
            value={sortOption}
            onChange={(e) =>
              setSearchParams((prev) => {
                prev.set("sort", e.target.value);
                return prev;
              })
            }
            className={`flex-1 min-w-[110px] md:min-w-[140px] border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-mid bg-white cursor-pointer transition-all ${
              isScrolled
                ? "px-2 py-1.5 text-xs rounded-lg md:px-4 md:py-2 md:text-sm md:rounded-xl"
                : "px-3 py-1.5 md:px-4 md:py-2 text-sm md:text-base rounded-xl"
            }`}
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="highest-rated">Highest Rated</option>
          </select>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
              : "flex flex-col gap-4 md:gap-6"
          }
        >
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              viewMode={viewMode}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-24">
          <div className="text-6xl mb-4 opacity-30">🌿</div>
          <h3 className="text-2xl font-serif font-bold">No products found</h3>
          <p className="text-gray-500 mt-2">
            Try adjusting your filters or search term.
          </p>
        </div>
      )}
    </div>
  );
}
