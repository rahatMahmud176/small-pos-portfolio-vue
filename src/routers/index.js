import {createRouter, createWebHistory } from "vue-router"
 
const Pos = ()=> import("../views/Pos.vue");
const ProductAdd = () =>  import("../views/ProductAdd.vue");
const ProductList = ()=> import("../views/ProductList.vue");
const StockAdd = ()=> import('../views/StockAdd.vue');
const StockList = ()=> import('../views/StockList.vue');

const route = [
    {path:"/", component:Pos},
    {path:'/product-add', component: ProductAdd},
    {path:'/product-list', component: ProductList},
    {path:'/stock-add', component: StockAdd},
    {path:'/stock-list', component: StockList},
]

const router = createRouter({
    routes:route,
    history: createWebHistory()
})

export default router;