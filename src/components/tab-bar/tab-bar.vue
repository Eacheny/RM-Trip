<template>
  <div class="tab-bar">
    <van-tabbar 
    v-model="currentIndex" 
    active-color="#ff9854" 
    route>
      <template v-for="(item, index) in tabbarData" >
          <van-tabbar-item :to="item.path">
          <span>{{ item.text }}</span>
          <template #icon>
            <img v-if="currentIndex !==index" :src="getAssetURL(item.image)" >
            <img v-else :src="getAssetURL(item.imageActive)">
          </template>
        </van-tabbar-item>
      </template>
    </van-tabbar>

  </div>
</template>


<!-- <template>
  <div class="tab-bar">
    <template v-for="(item, index) in tabbarData">
      <div 
      class="tab-bar-item" 
      :class="{active: currentIndex == index}"
      @click="itemClick(index , item)"
      >
        <img v-if="currentIndex !==index"   :src="getAssetURL(item.image)" >
        <img v-else :src="getAssetURL(item.imageActive)">
        <span class="text">{{ item.text }}</span>
      </div>
   </template>
  </div>
</template> -->


<script setup>
import tabbarData from '@/assets/data/tabbar';
import  getAssetURL  from '@/utils/load_assets'; 
import { watch } from 'vue';
import { ref } from 'vue'; 
import { useRoute } from 'vue-router';

// 点击的时候修改currentIndex,获取v-for的index来传入index和item,用于获取path
const currentIndex = ref(0);   
const route = useRoute()
watch(route,(newValue)=>{
  const index = tabbarData.findIndex(item=>item.path === newValue.path)
  if(index === -1) return
  currentIndex.value = index
})
 
</script>

<style lang="less" scoped>
.tab-bar {
   img {
    height: 26px;
   }
}
 
 
</style>
