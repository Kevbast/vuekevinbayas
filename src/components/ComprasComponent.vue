<template>
  <h1>Compras</h1>
  <div
    class="table-responsive"
  >
    <table
        class="table table-primary"
    >
        <thead>
            <tr>
                <th scope="col">idCubo</th>
                <th scope="col">idPedido</th>
                <th scope="col">idUsuario</th>
                <th scope="col">fechaPedido</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="compra of compras" :key="compra">
                <td>{{ compra.idCubo }}</td>
                <td>{{ compra.idPedido }}</td>
                <td>{{ compra.idUsuario }}</td>
                <td>{{ compra.fechaPedido }}</td>
            </tr>
        </tbody>
    </table>
  </div>
  
</template>

<script>
import ServiceCubos from '@/services/ServiceCubos';
const service= new ServiceCubos();
export default {
    data(){
        return{
            compras:[]
        }
    },mounted(){
         if (service.getToken() != null) {
      console.log("Entrando al Perfil...");
      console.log("Cargando los datos del perfil...");
            service.getCompras().then(response=>{
                this.compras=response.data;
                console.log("Lista de compras"+ this.compras)
            })
  } else {
      // Si no hay token, redirige a la ruta '/' (inicio o login).
      this.$router.push('/login');
  }
    }
}
</script>

<style>

</style>