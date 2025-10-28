<template>
  <div class="product-card" @click="goToDetail">
    <div class="image-container">
      <img :src="product.thumbnail" :alt="product.title" />
      <div class="rating-badge">{{ product.rating }}</div>
    </div>
    <div class="card-content">
      <h3 class="product-title">{{ product.title }}</h3>
      <p class="product-brand">{{ product.brand }}</p>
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
    </div>
  </div>
</template>

<script setup>
import { defineProps, computed } from "vue";
import { useRouter } from "vue-router";

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
});

const router = useRouter();

const originalPrice = computed(() => {
  if (!props.product?.discountPercentage) {
    return props.product?.price || 0;
  }
  return props.product.price / (1 - props.product.discountPercentage / 100);
});

const goToDetail = () => {
  router.push(`/products/${props.product.id}`);
};
</script>

<style lang="scss" scoped>
@import "../../styles/mixins.scss";

.product-card {
  background: white;
  border-radius: 0.75rem;
  overflow: hidden;
  box-shadow: 0 0.125rem 0.5rem rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;

  &:hover {
    transform: translateY(-0.25rem);
    box-shadow: 0 0.25rem 1rem rgba(0, 0, 0, 0.15);
  }
}

.image-container {
  position: relative;
  width: 100%;
  height: 240px;
  overflow: hidden;
  background: #f5f5f5;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;
  }

  &:hover img {
    transform: scale(1.05);
  }
}

.rating-badge {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background: rgba(255, 255, 255, 0.9);
  padding: 0.25rem 0.5rem;
  border-radius: 0.375rem;
  font-size: 0.85rem;
  font-weight: 600;
}

.card-content {
  padding: fluid-type(0.8rem, 1.6rem);
  display: flex;
  flex-direction: column;
  gap: fluid-type(0.5rem, 1rem);
}

.product-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: $text-primary;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  line-clamp: 2;
  overflow: hidden;
}

.product-brand {
  font-size: 0.9rem;
  color: $text-secondary;
  text-transform: capitalize;
}

.price-section {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.price-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.price {
  font-size: 1.3rem;
  font-weight: 700;
  color: $primary-color;
}

.original-price {
  font-size: 1rem;
  color: $text-secondary;
  text-decoration: line-through;
  font-weight: 400;
}

.discount {
  font-size: 0.75rem;
  color: $success-color;
  font-weight: 600;
}
</style>
