
<template>
  <div class="home">
    <home-nav-bar/> 
    <div class="banner">
      <img src="@/assets/img/home/banner.webp" alt="">
    </div>
    <home-search-box />
    <home-categories />

    <div class="search-bar" v-show="isShowSearchBar">
      <search-bar />
    </div>
    <home-content /> 
  </div>
</template>

<script setup>
import searchBar from "@/components/search-bar/search-bar.vue";
import useScroll from "@/hooks/useScroll";
import useHomeStore from "@/stores/modules/home";
import homeNavBar from "./cpns/home-nav-bar.vue";
import homeSearchBox from "./cpns/home-search-box.vue";
import homeCategories from "./cpns/home-categories.vue";
import homeContent from "./cpns/home-content.vue"; 
import { computed, watch } from "vue";

  //发送网络请求'
  const homeStore = useHomeStore()
  homeStore.fetchHotSuggestData()
  homeStore.fetchCategoryData() 
  homeStore.fetchHouselistData()
 
 
  //监听window窗口的滚动
  //节流
  const {isReachBottom, scrollTop} =  useScroll() 
  watch(isReachBottom, (newValue)=>{
    if(newValue) {
      homeStore.fetchHouselistData().then(()=>{
        isReachBottom.value = false
      }) 
    }
  })   

  //定义可响应式数据， 依赖另一个可响应数据，就可以使用计算函数
  const isShowSearchBar = computed(()=>{
    return scrollTop.value > 350
  })

  
</script>

<style lang="less" scoped>
 .banner { 
    img {
      width: 100%;
    }
 }
 .home {
  margin-bottom: 60px;
 }

 .search-bar { 
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 45px;
  padding: 16px 16px 10px;
  background-color: #fff;
  z-index: 9;
 }
</style>
