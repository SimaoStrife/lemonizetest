<template>
  <div class="product-detail">
    <div v-if="loading" class="loading">Loading product...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else-if="product" class="detail-container">
      <button @click="$router.push('/')" class="back-button">← Back</button>

      <div class="product-detail-content">
        <div class="image-gallery">
          <img :src="selectedImage" :alt="product.title" class="main-image" />
          <div
            class="additional-images"
            v-if="product.images && product.images.length > 1"
          >
            <img
              v-for="(image, index) in product.images.slice(0, 4)"
              :key="index"
              :src="image"
              :alt="`${product.title} ${index + 1}`"
              class="thumb-image"
              :class="{ active: selectedImage === image }"
              @click="selectImage(image)"
            />
          </div>
        </div>

        <div class="product-info">
          <div class="badges">
            <span v-if="product.brand" class="brand-badge">{{
              product.brand
            }}</span>
            <span class="category-badge">{{ product.category }}</span>
          </div>

          <h1 class="product-title">{{ product.title }}</h1>

          <div class="price-section">
            <div class="price-row">
              <span class="price">${{ product.price.toFixed(2) }}</span>
              <span v-if="product.discountPercentage" class="original-price">
                ${{ originalPrice.toFixed(2) }}
              </span>
              <span v-if="product.discountPercentage" class="discount">
                Save {{ product.discountPercentage }}%
              </span>
            </div>
          </div>

          <div class="stock-info">
            <span
              :class="[
                'stock-badge',
                product.stock > 0 ? 'in-stock' : 'out-of-stock',
              ]"
            >
              {{
                product.stock > 0 ? `${product.stock} in stock` : "Out of stock"
              }}
            </span>
          </div>

          <p class="description">{{ product.description }}</p>

          <div class="rating-section">
            <span class="rating"> {{ product.rating }} ⭐ </span>
            <span class="reviews"
              >({{
                Array.isArray(product.reviews)
                  ? product.reviews.length
                  : product.reviews || 0
              }}
              reviews)</span
            >
          </div>

          <div
            class="reviews-section"
            v-if="Array.isArray(product.reviews) && product.reviews.length > 0"
          >
            <button @click="showReviews = !showReviews" class="reviews-toggle">
              <span class="reviews-title">Customer Reviews</span>
              <span class="arrow" :class="{ open: showReviews }">▼</span>
            </button>
            <div class="reviews-list" v-show="showReviews">
              <div
                v-for="(review, index) in product.reviews"
                :key="index"
                class="review-item"
              >
                <div class="review-header">
                  <span class="reviewer-name">{{ review.reviewerName }}</span>
                  <span class="review-rating">{{ review.rating }} ⭐</span>
                </div>
                <p class="review-comment">{{ review.comment }}</p>
                <span class="review-date">{{
                  new Date(review.date).toLocaleDateString()
                }}</span>
              </div>
            </div>
          </div>

          <div class="specs">
            <div class="spec-item">
              <span class="spec-label">Brand:</span>
              <span class="spec-value">{{ product.brand }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Category:</span>
              <span class="spec-value">{{ product.category }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">SKU:</span>
              <span class="spec-value">{{ product.sku }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { api } from "../../services/api";

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
});

const product = ref(null);
const loading = ref(true);
const error = ref(null);
const showReviews = ref(false);
const selectedImage = ref(null);

const selectImage = (image) => {
  selectedImage.value = image;
};

const originalPrice = computed(() => {
  if (!product.value || !product.value.discountPercentage) {
    return product.value?.price || 0;
  }
  return product.value.price / (1 - product.value.discountPercentage / 100);
});

onMounted(async () => {
  try {
    const data = await api.getProductById(props.id);
    product.value = data;
    selectedImage.value =
      data.images && data.images.length > 0 ? data.images[0] : data.thumbnail;
    loading.value = false;
  } catch (err) {
    error.value = "Failed to load product details";
    loading.value = false;
  }
});
</script>

<style lang="scss" scoped>
@import "../../styles/mixins.scss";
.product-detail {
  padding: fluid-type(1.2rem, 2.4rem);
  max-width: 1440px;
  margin: 0 auto;
}

.back-button {
  background: $primary-color;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-size: 1rem;
  cursor: pointer;
  margin-bottom: 2rem;
  transition: background 0.2s;

  &:hover {
    background: darken($primary-color, 10%);
  }
}

.loading,
.error {
  text-align: center;
  padding: 3rem;
  font-size: 1.2rem;
}

.error {
  color: $error-color;
}

.detail-container {
  background: white;
  border-radius: 12px;
  padding: fluid-type(1rem, 2.5rem);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.product-detail-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: fluid-type(2rem, 3rem);
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.image-gallery {
  .main-image {
    width: 100%;
    aspect-ratio: 1.25 / 1;
    object-fit: cover;
    background: #f5f5f5;
    border-radius: 0.5rem;
    margin-bottom: 1rem;
  }

  .additional-images {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.5rem;

    .thumb-image {
      width: 100%;
      height: 80px;
      object-fit: cover;
      border-radius: 0.25rem;
      cursor: pointer;
      transition: all 0.2s;
      border: 2px solid transparent;

      &:hover {
        transform: scale(1.05);
        opacity: 0.8;
      }

      &.active {
        border-color: $primary-color;
        opacity: 1;
      }
    }
  }
}

.product-info {
  display: flex;
  flex-direction: column;
  gap: fluid-type(1.2rem, 2.4rem);
}

.badges {
  display: flex;
  gap: fluid-type(0.5rem, 1rem);
  flex-wrap: wrap;
}

.brand-badge,
.category-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 0.375rem;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: capitalize;
}

.brand-badge {
  background: $primary-color;
  color: white;
}

.category-badge {
  background: $text-secondary;
  color: white;
}

.product-title {
  font-size: fluid-type(1.5rem, 2rem);
  font-weight: 700;
  color: $text-primary;
  line-height: 1.2;
}

.rating-section {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.rating {
  font-size: 1.1rem;
  font-weight: 600;
}

.reviews {
  font-size: 0.9rem;
  color: $text-secondary;
}

.price-section {
  display: flex;
  // flex-direction: column;
  gap: 0.5rem;
}

.price-row {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.price {
  font-size: 2rem;
  font-weight: 700;
  color: $primary-color;
}

.original-price {
  font-size: 1.5rem;
  color: $text-secondary;
  text-decoration: line-through;
  font-weight: 400;
}

.discount {
  font-size: 1rem;
  color: $success-color;
  font-weight: 600;
  display: inline-block;
}

.stock-badge {
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  font-weight: 600;

  &.in-stock {
    background: #d4edda;
    color: #155724;
  }

  &.out-of-stock {
    background: #f8d7da;
    color: #721c24;
  }
}

.description {
  font-size: 1rem;
  line-height: 1.6;
  color: $text-secondary;
}

.reviews-section {
  border-top: 0.0625rem solid $border-color;
  border-bottom: 0.0625rem solid #e0e0e0;
}

.reviews-toggle {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: none;
  border: none;
  padding: fluid-type(0.75rem, 1rem) 0;
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: 600;
  color: $text-primary;
  transition: color 0.2s;

  &:hover {
    color: $primary-color;
  }
}

.arrow {
  display: inline-block;
  transition: transform 0.3s ease;
  font-size: 0.8rem;
  color: $text-secondary;

  &.open {
    transform: rotate(180deg);
  }
}

.reviews-list {
  display: flex;
  flex-direction: column;
  gap: fluid-type(1rem, 1.5rem);
}

.review-item {
  background: #f8f9fa;
  border-radius: 0.5rem;
  padding: fluid-type(1rem, 1.25rem);
  border-left: 3px solid $primary-color;
}

.review-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.reviewer-name {
  font-weight: 600;
  color: $text-primary;
  font-size: 1rem;
}

.review-rating {
  font-weight: 600;
  color: $primary-color;
}

.review-comment {
  color: $text-secondary;
  margin: 0.5rem 0;
  line-height: 1.6;
}

.review-date {
  font-size: 0.85rem;
  color: $text-secondary;
}

.specs {
  display: flex;
  flex-direction: column;
  gap: fluid-type(0.5rem, 1rem);
}

.spec-item {
  display: flex;
  gap: fluid-type(0.75rem, 1.5rem);

  .spec-label {
    font-weight: 600;
    color: $text-secondary;
    min-width: 6.25rem;
  }

  .spec-value {
    color: $text-primary;
    text-transform: capitalize;
  }
}
</style>
