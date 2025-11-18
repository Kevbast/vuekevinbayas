<template>
  <h1>LOGIN</h1>
  <form v-on:submit.prevent="login()" class="form-label" style="width: 50%; margin: auto;">
        <label class="form-label" >Email</label>
        <input type="text" class="form-control" v-model="persona.email">
        <label class="form-label">Password</label>
        <input class="form-control" type="text" v-model="persona.password">

        <button class="btn btn-info">LOGIN</button>
    </form>
</template>

<script>
import ServiceCubos from '@/services/ServiceCubos';
const service= new ServiceCubos();
export default {
name:"LoginComponent",
data(){
    return{
        persona:{
            email:"",
            password:"",
        }
    }
},methods:{
    login(){
        console.log(this.persona)
        service.login(this.persona).then(response=>{
            console.log("Entrando..");
            service.saveToken(response.data.response);
            console.log(response.data.response);
            this.$router.push('/perfil');
        })
    }
}

}
</script>

<style>

</style>