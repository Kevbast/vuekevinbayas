<template>
  <h1>Perfil</h1>
  <ul class="list-group" style="width: 50%; margin: auto; text-align: center;">
    <li class="list-group-item">ID EMPLEADO:{{ perfil.idUsuario }}</li>
    <li class="list-group-item">ID EMPLEADO:{{ perfil.nombre }}</li>
    <li class="list-group-item">ID EMPLEADO:{{ perfil.email }}</li>
    <li class="list-group-item">ID EMPLEADO:{{ perfil.pass }}</li>
  </ul>
</template>

<script>
import ServiceCubos from '@/services/ServiceCubos';
const service= new ServiceCubos();
export default {
data(){
  return{
    perfil:[]
  }
},mounted(){
// Esta es la condición para proteger el Home:
  if (service.getToken() != null) {
      console.log("Entrando al Perfil...");
      console.log("Cargando los datos del perfil...");
    service.getPerfil().then(response=>{
      this.perfil=response.data;
      console.log(this.perfil)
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