import { ref, onMounted, onUnmounted } from 'vue'
import { useThrottleFn } from '@vueuse/core'
export default function useScroll(elRef) {
  let el = window 
  const isReachBottom = ref(false)
  const scrollHeight = ref(0)
  const clientHeight = ref(0)
  const scrollTop = ref(0)

  //防抖 \ 节流
  const scrollListenerHandler =()=>{
    if(el===window){
      clientHeight.value = document.documentElement.clientHeight
      scrollTop.value = document.documentElement.scrollTop
      scrollHeight.value = document.documentElement.scrollHeight
    }else{
      clientHeight.value = el.clientHeight
      scrollTop.value = el.scrollTop
      scrollHeight.value = el.scrollHeight
    }  
    
   console.log("滚动~~~~~") 
  // ↑ 减 1 是为了兼容浮点误差
    if(scrollTop.value + clientHeight.value >= scrollHeight.value-1){
      console.log("到底了。。。。。。") 
      isReachBottom.value = true
      
    }      
  }
  onMounted(() => {
  if (elRef ){
    el = elRef.value
    // console.log(el)
  }
   el.addEventListener('scroll', scrollListenerHandler)
  })

  onUnmounted(() => { 
    el.removeEventListener('scroll', scrollListenerHandler)
  })
 
  return {isReachBottom, scrollHeight, clientHeight, scrollTop}
}