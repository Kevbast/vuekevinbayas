<template>
  <h1>Hacer pedido de la compra</h1>
    <form v-on:submit.prevent="insertCompra()" class="form-label" style="width: 50%; margin: auto;">
        <label class="form-label" >Selecciona el cubo a comprar</label>
        
        <select v-model="cubo.idCubo" class="form-select">
            <option v-for="cubo in cubos" :key="cubo" :value="cubo.idCubo">{{ cubo.nombre }}</option>
        </select>

        <button class="btn btn-info">Comprar cubo</button>
    </form>

</template>

<script>
import ServiceCubos from '@/services/ServiceCubos';
const service= new ServiceCubos();
export default {
data(){
  return{
    cubos:[],
    cubo:{
        idCubo:0,
        nombre:"",
        modelo:"",
        marca:"",
        color:"",
        imagen:"",
        precio:0,
        valoracion:0
    }
  }
},mounted(){
// Esta es la condición para proteger el Home:
  if (service.getToken() != null) {
      console.log("Entrando a create...");
      
      service.getCubos().then(response=>{
        this.cubos=response;
        console.log("Cargando cubos: "+ this.cubos)
      })
  } else {
      // Si no hay token, redirige a la ruta '/' (inicio o login).
      this.$router.push('/login');
  }
},methods:{
    insertCompra(){
        console.log(this.cubo);
         service.insertCubo(this.cubo,this.cubo.idCubo).then(()=>{
             console.log("CUBO COMPRADO");
             this.$router.push('/compras');
         })
    }
}
}
</script>

<style>

</style>