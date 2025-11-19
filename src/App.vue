<template>
  <div class="app">
       <!-- 关键：用 v-slot 手动渲染 router-view -->
    <router-view v-slot="{ Component }">
      <keep-alive :include="keepAliveNames">
        <component :is="Component" />
      </keep-alive>
    </router-view>2

     <tab-bar v-if="!route.meta.hideTabBar"/> 
     <loading/>
     
    
  </div>  
</template>
  
<script setup>  
import { useRoute } from "vue-router";
import TabBar from "./components/tab-bar/tab-bar.vue"
import loading from "./components/loading/loading.vue";
import { computed } from "vue";


  // 动态 include 列表：只有标记 keepAlive 的页面才缓存
 
const keepAliveNames = computed(() =>
  route.meta.keepAlive ? [route.name] : []
)
const route = useRoute()
</script>

<style scoped lang="less">

</style>
