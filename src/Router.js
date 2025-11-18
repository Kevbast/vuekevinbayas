import { createWebHistory,createRouter } from "vue-router";

import HomeComponent from "./components/HomeComponent.vue";
import PerfilComponent from "./components/PerfilComponent.vue";
import ComprasComponent from "./components/ComprasComponent.vue";
import InsertCompra from "./components/InsertCompra.vue";
import DetailsMarca from "./components/DetailsMarca.vue";
import LoginComponent from "./components/LoginComponent.vue";

const myRoutes=[
    {path:"/", component:HomeComponent},
    {path:"/detailsmarca/:marca", component:DetailsMarca},
    {path:"/login", component:LoginComponent},
    {path:"/perfil", component:PerfilComponent},
    {path:"/compras", component:ComprasComponent},
    {path:"/insertcompra", component:InsertCompra},

]
const router=createRouter({
    history:createWebHistory(),
    routes:myRoutes
})

export default router;