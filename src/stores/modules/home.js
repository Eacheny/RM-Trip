import { getHomeHotSuggests, getHomeCategories, getHomeHouselist } from "@/service";
import { defineStore } from "pinia"; 
import rmRequest from "@/service/request"; 

const useHomeStore = defineStore("home", { 
  state: () => ({
    hotSuggests: [],
    categories: [],
    houselist: [],
    currentPage: 1,
    }),
    actions: {
      async fetchHotSuggestData() {
        const res = await getHomeHotSuggests()
        this.hotSuggests = res.data
      },
      async fetchCategoryData() {
        const res = await getHomeCategories()
        this.categories = res.data
      },

      async fetchHouselistData() {
        const res = await getHomeHouselist(this.currentPage)
        this.houselist.push(...res.data)  
        this.currentPage++
      }
    } 
})

export default useHomeStore