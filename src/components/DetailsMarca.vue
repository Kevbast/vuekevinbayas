<template>
  <h1>Details Marca: {{ $route.params.marca }}</h1>
  <div
        class="table-responsive"
    >
        <table
            class="table table-primary"
        >
            <thead>
                <tr>
                    <th scope="col">idCubo</th>
                    <th scope="col">nombre</th>
                    <th scope="col">modelo</th>
                    <th scope="col">marca</th>
                    <th scope="col">color</th>
                    <th scope="col">imagen</th>
                    <th scope="col">precio</th>
                    <th scope="col">valoracion</th>
                </tr>
            </thead>
            <tbody> 
                    <tr v-for="cubo of cubos" :key="cubo">
                        <td>{{cubo.idCubo}}</td>
                        <td>{{cubo.nombre}}</td>
                        <td>{{cubo.modelo}}</td>
                        <td>{{cubo.marca}}</td>
                        <td>{{cubo.color}}</td>
                        <td><img :src="cubo.imagen" style="width: 100px;height: 100px;"></td>
                        <td>{{cubo.precio}}</td>
                        <td>{{cubo.valoracion}}</td>
                    </tr>               
            </tbody>
        </table>
    </div>
</template>

<script>
import ServiceCubos from '@/services/ServiceCubos';
const service = new ServiceCubos();
export default {
data(){
    return{
        cubos:[],
    }
},mounted(){
    this.loadCubos();
},methods:{
    loadCubos(){
        service.findCubosMarca(this.$route.params.marca).then(result=>{
        console.log("Recuperando lista de marcas")
        this.cubos=result;
    })
    }
},watch:{
    '$route.params.marca'(nextVal,oldVal){
        if(nextVal!=oldVal){
            this.loadCubos();
        }
    }
}
}
</script>

<style>

</style>