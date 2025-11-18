<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light">
        <div class="container-fluid">
            <router-link class="navbar-brand" to="/">VUE SERVICIOS</router-link>
            <button
                class="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation"
            >
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                    <li class="nav-item">
                        <router-link class="nav-link" to="/">Home</router-link>
                    </li>
                    <!-- DROPDOWN MENU -->
                    <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        MARCAS
                    </a>
                    <ul class="dropdown-menu" >
                         <li v-for="marca in marcas" :key="marca">
                            <router-link class="dropdown-item" :to="'/detailsmarca/'+marca">{{ marca }}</router-link></li>
                    </ul>
                    </li>

                    <li class="nav-item">
                        <router-link class="nav-link" to="/login">Login</router-link>
                    </li>

                    <li class="nav-item">
                        <router-link class="nav-link" to="/perfil">Perfil</router-link>
                    </li>
                    <li class="nav-item">
                        <router-link class="nav-link" to="/compras">Compras</router-link>
                    </li>
                    <li class="nav-item">
                        <router-link class="nav-link" to="/insertcompra">Hacer Compra</router-link>
                    </li>

                    
                </ul>
                
                <!-- Espacio derecho: puedes añadir botones o formularios aquí -->
                 <button @click="cerrarSesion()" class="btn btn-danger">Cerrar Sesión</button>
            </div>
        </div>
    </nav>
</template>

<script>
import ServiceCubos from '@/services/ServiceCubos';
const service = new ServiceCubos();
export default {
data(){
    return{
        marcas:[],

    }
},mounted(){
    service.getMarcas().then(result=>{
        console.log("Recuperando lista de marcas")
        this.marcas=result;
    })
},methods:{
    cerrarSesion(){
        service.removeToken()
        console.log("TOKEN ELIMINADO,CERRADA LA SESIÓN");
        this.$router.push('/login');
    }
}

}
</script>

<style>

</style>