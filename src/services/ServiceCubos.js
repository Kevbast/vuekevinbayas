import axios from "axios";
import Global from "@/Global";
export default class ServiceCubos{
    //Menu
    getMarcas(){
        return new Promise(function(resolve){
            let request="api/cubos/marcas";
            let url= Global.apiCubos+request
            axios.get(url).then(response=>{
                console.log(response.data);
                //pasamos la promesa,mirar si hay que usar .data 
                resolve(response.data);
            })
        })
    }//final
    findCubosMarca(marca){
        return new Promise(function(resolve){
            let request="api/cubos/cubosmarca/"+marca;
            let url= Global.apiCubos+request
            axios.get(url).then(response=>{
                console.log(response.data);
                //pasamos la promesa,mirar si hay que usar .data 
                resolve(response.data);
            })
        })
    }//final

    //Home
    getCubos(){
        return new Promise(function(resolve){
            let request="api/cubos";
            let url= Global.apiCubos+request
            axios.get(url).then(response=>{
                console.log(response.data);
                //pasamos la promesa,mirar si hay que usar .data 
                resolve(response.data);
            })
        })
    }

    //SEGUIMOS CON EL LOGIN
    login(user){
        return new Promise(function (resolve) {
            console.log(user);
            var request = "api/manage/login";
            var url = Global.apiCubos + request;
            axios.post(url, user).then((response) => {
                resolve(response);
            })
        });
    }
    saveToken(token) {
        localStorage.setItem("auth_token", token);
    }

    getToken() {
        return localStorage.getItem("auth_token");
    }

    removeToken() {
        localStorage.removeItem("auth_token");
    }

    //seguimos con las funciones perfil,compra e insertcompra
    getPerfil() {
        var request = "api/manage/perfilusuario";
        var url = Global.apiCubos + request;

        return new Promise(function (resolve) {
            axios.get(url, {
                headers: {
                    "Authorization": "Bearer " + localStorage.getItem("auth_token")
                }
            }).then((response) => {
                resolve(response);
            });
        });
    }

    //Seguimos con HOME
    getCompras() {
        let request="api/compra/comprasusuario";
        let apiUrl=Global.apiCubos + request;
        return new Promise(function (resolve) {
            axios.get(apiUrl, {
                headers: {"Authorization": "Bearer " + localStorage.getItem("auth_token")}
            }).then((response) => {
                resolve(response);
            });
        });
    }
    //Insert Cubo
     insertCubo(cubo,idCubo){
        let request = "api/compra/insertarpedido/"+idCubo;
        let url = Global.apiCubos + request;
        console.log("Cubo: "+cubo.nombre);
        console.log("IdCubo: "+idCubo);
        return new Promise(function (resolve) {
            axios.post(url, cubo,{
                headers: {"Authorization": "Bearer " + localStorage.getItem("auth_token")}
            }).then((response) => {
                resolve(response);
            });
        });
    }

}