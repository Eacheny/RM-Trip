<template>
  <div class="loading" 
  v-if="mainStore.isLoading"
  @click="LoadingClick"
  >
    <div class="bg">
      <img src="@/assets/img/home/full-screen-loading.gif" alt="">
    </div>
    
  </div>
</template>

<script setup>
import useMainStore from '@/stores/modules/main';   
import { computed } from 'vue'
const mainStore= useMainStore() 

const LoadingClick = () => {
  mainStore.isLoading = false
}
</script>

<style lang="less" scoped>
 .loading {
  position: fixed;
  z-index: 999;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0; 
  display: flex;
  justify-content: center;
  align-items: center; 

  background: rgba(0,0,0,0.5);

    .bg {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 104px;
      height: 104px;
      // background: url(@/asset/img/home/loading-bg.png) 0 0 / 100% 100%;
      background: url(@/assets/img/home/loading-bg.png) 0 0 / 100% 100%;


      img {
        width: 70px;
        height: 70px; 
        margin-bottom: 9px;
      }
    }


 }
</style>
