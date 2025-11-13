import { getHomeHotSuggests } from "@/service";
import { defineStore } from "pinia"; 
import rmRequest from "@/service/request";

const useHomeStore = defineStore("home", { 
  state: () => ({
    hotSuggests: [],
    categories: [],
    }),
    actions: {
      async fetchHotSuggestData() {
        const res = await getHomeHotSuggests()
        this.hotSuggests = res.data
      }
    }
})

export default useHomeStore