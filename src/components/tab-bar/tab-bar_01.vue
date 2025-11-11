<template>
  <div class="tab-bar">
    <template v-for="(item, index) in tabbarData">
      <div class="tab-bar-item">
        <img :src="getAssetURL(item.image)" >
        <span class="text">{{ item.text }}</span>
      </div>
   </template>
  </div>
</template>

<script setup>
import tabbarData from '@/assets/data/tabbar';
import  getAssetURL  from '@/utils/load_assets'; 
// const getAssetURL = (image) => {
//   if (!image) return '';
//   return new URL(`../../assets/img/${image}`, import.meta.url).href;
// };
 
 
</script>

<style lang="less" scoped>
.tab-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50px;
  display: flex;
  
  border-top: 1px solid #f3f3f3;
}

.tab-bar-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  .text {
    font-size: 12px;
  }

  img {
    width: 36px;
  }
}
</style>
