import { ref, onMounted, onUnmounted } from 'vue'
import { useThrottleFn } from '@vueuse/core'
export default function useScroll() {
  const isReachBottom = ref(false)
  const scrollHeight = ref(0)
  const clientHeight = ref(0)
  const scrollTop = ref(0)

  //防抖 \ 节流
  const scrollListenerHandler =()=>{
     clientHeight.value = document.documentElement.clientHeight
     scrollTop.value = document.documentElement.scrollTop
     scrollHeight.value = document.documentElement.scrollHeight
     console.log("监听到滚动~")
    if(scrollTop.value + clientHeight.value >= scrollHeight.value){
      console.log("到底了。。。。。。") 
      isReachBottom.value = true
    }      
  }
  onMounted(() => {
   window.addEventListener('scroll', scrollListenerHandler)
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', scrollListenerHandler)
  })
 
  return {isReachBottom, scrollHeight, clientHeight, scrollTop}
}