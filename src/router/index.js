import { createRouter, createWebHashHistory   } from "vue-router";

const router= createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
    },
    {
      path: '/home',
      //使用懒加载
      component: () => import('@/views/home/Home.vue'),
      name: 'Home',
    },
    {
      path: '/order',
      component: () => import('@/views/order/Order.vue'),
      name: 'Order',
    },
    {
      path: '/message',
      component: () => import('@/views/message/Message.vue'),
      name: 'Message'
    },
    {
      path:'/favor',
      component: () => import('@/views/favor/Favor.vue'),
      name:'Favor'
    },
    {
      path: '/city',
      component: () => import('@/views/city/City.vue'),
      name: 'City',
      // meta: {
      //   hideTabBar: true
      // }
    },

  ],
    
})


export default router;