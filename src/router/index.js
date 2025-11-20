import { createRouter, createWebHashHistory   } from "vue-router";

const router= createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      component: () => import('@/views/home/Home.vue'),
      meta:{
        keepAlive: true
      }
    },
    {
      path: '/home',
      //使用懒加载
      component: () => import('@/views/home/Home.vue'),
      name: 'Home',
      meta:{
        keepAlive: true
      }
    },
    {
      path: '/order',
      component: () => import('@/views/order/Order.vue'),
      name: 'Order',
    },
    {
      path: '/message',
      component: () => import('@/views/message/Message.vue'),
      name: 'Message',
      meta: {
        hideTabBar: true
      }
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
     {
      path:'/search',
      component: () => import('@/views/search/search.vue'),
      meta: {
        hideTabBar: true
      }
    },
     {
      path:'/detail/:id',
      component: () => import('@/views/detail/detail.vue'), 
    },
  ],
    
})


export default router;