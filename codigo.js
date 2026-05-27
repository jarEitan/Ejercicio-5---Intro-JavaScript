function validar(){
    const nombre = document.getElementById("entrada").value;
    let correcto = false
    
    if(nombre.length >= 8 && nombre !== nombre.toLowerCase()){
        correcto = true
        const incorrecto = document.getElementById(1)
        incorrecto.className = ""

    }else{
        const incorrecto = document.getElementById(1)
        incorrecto.className = "mostrar"
    }
    console.log(correcto)
}