<template>
  <div class="app">
       <!-- 关键：用 v-slot 手动渲染 router-view -->
    <router-view v-slot="{ Component }">
      <keep-alive :include="keepAliveNames">
        <component :is="Component" />
      </keep-alive>
    </router-view> 

     <tab-bar v-show="!route.meta.hideTabBar"/> 
     <loading/> 
  </div>  
</template>
  
<script setup>  
import { useRoute } from "vue-router";
import TabBar from "./components/tab-bar/tab-bar.vue"
import loading from "./components/loading/loading.vue";
import { computed } from "vue";

 
 
  const route = useRoute()
  const keepAliveNames = computed(() =>{ 
    route.meta.keepAlive ? [route.name] : []
  }) 
 
</script>

<style scoped lang="less">

</style>
