<template>
  <div class="product-overview">
    <header class="header">
      <h1>Products</h1>
    </header>

    <div class="filters-container">
      <div class="search-box">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search products..."
          @input="handleSearch"
          class="search-input"
        />
      </div>

      <div class="filter-group">
        <label>Filter by Category:</label>
        <select
          v-model="selectedCategory"
          @change="handleCategoryFilter"
          class="category-select"
        >
          <option value="">All Categories</option>
          <option
            v-for="category in categories"
            :key="category"
            :value="category"
          >
            {{ category }}
          </option>
        </select>
      </div>

      <div class="filter-group">
        <label>Sort by:</label>
        <select v-model="sortBy" class="sort-select">
          <option value="">Default</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating-low">Rating: Low to High</option>
          <option value="rating-high">Rating: High to Low</option>
        </select>
      </div>
    </div>

    <div v-if="loading" class="loading">Loading products...</div>

    <div v-else-if="error" class="error">{{ error }}</div>

    <div v-else class="products-grid">
      <ProductCard
        v-for="product in sortedProducts"
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { api } from "../../services/api";
import ProductCard from "../atoms/ProductCard.vue";

const products = ref([]);
const loading = ref(true);
const error = ref(null);
const searchQuery = ref("");
const selectedCategory = ref("");
const sortBy = ref("");
const categories = ref([]);

onMounted(async () => {
  try {
    const data = await api.getProducts();
    products.value = data.products;
    categories.value = [...new Set(data.products.map((p) => p.category))];
    loading.value = false;
  } catch (err) {
    error.value = "Failed to load products";
    loading.value = false;
  }
});

const handleSearch = async () => {
  if (searchQuery.value.trim()) {
    try {
      const data = await api.searchProducts(searchQuery.value);
      products.value = data.products;
      selectedCategory.value = "";
    } catch (err) {
      error.value = "Failed to search products";
    }
  } else {
    try {
      const data = await api.getProducts();
      products.value = data.products;
    } catch (err) {
      error.value = "Failed to load products";
    }
  }
};

const handleCategoryFilter = async () => {
  if (selectedCategory.value) {
    try {
      const data = await api.getProductsByCategory(selectedCategory.value);
      products.value = data.products;
      searchQuery.value = "";
    } catch (err) {
      error.value = "Failed to filter products";
    }
  } else {
    try {
      const data = await api.getProducts();
      products.value = data.products;
    } catch (err) {
      error.value = "Failed to load products";
    }
  }
};

const sortedProducts = computed(() => {
  if (!sortBy.value) return products.value;

  const sorted = [...products.value];

  switch (sortBy.value) {
    case "price-low":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-high":
      return sorted.sort((a, b) => b.price - a.price);
    case "rating-low":
      return sorted.sort((a, b) => a.rating - b.rating);
    case "rating-high":
      return sorted.sort((a, b) => b.rating - a.rating);
    default:
      return sorted;
  }
});
</script>

<style lang="scss" scoped>
@import "../../styles/mixins.scss";
.product-overview {
  max-width: 1440px;
  margin: 0 auto;
  padding: fluid-type(1.2rem, 2.4rem);
}

.header {
  margin-bottom: 2rem;
  text-align: center;

  h1 {
    font-size: fluid-type(1.5rem, 2.5rem);
    color: $primary-color;
  }
}

.filters-container {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  align-items: flex-end;

  @media (max-width: 768px) {
    flex-direction: column;
  }
}

.search-box {
  flex: 1;
  min-width: 12.5rem;

  @media (max-width: 768px) {
    width: 100%;
  }
}

.search-input {
  width: 100%;
  padding: 0.75rem;
  border: 0.125rem solid $border-color;
  border-radius: 0.5rem;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: $primary-color;
  }
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  label {
    font-size: 0.9rem;
    font-weight: 500;
    color: $text-secondary;
  }

  @media (max-width: 768px) {
    width: 100%;
  }
}

.category-select,
.sort-select {
  padding: 0.75rem;
  border: 0.125rem solid $border-color;
  border-radius: 0.5rem;
  font-size: 1rem;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: $primary-color;
  }
}

.loading,
.error {
  text-align: center;
  padding: 2rem;
  font-size: 1.2rem;
}

.error {
  color: $error-color;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(17.5rem, 1fr));
  gap: fluid-type(1.2rem, 2.4rem);

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}
</style>
