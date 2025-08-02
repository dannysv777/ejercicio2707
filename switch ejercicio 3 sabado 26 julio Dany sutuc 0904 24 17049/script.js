function calcular(){
    let num=Number(document.getElementById("numero").value);
    switch(num){
        case 1:
            document.getElementById("respuesta").innerHTML="El día es lunes";
            // Cambia el color del texto a verde
            document.getElementById("respuesta").style.color = "green";
            document.getElementById("respuesta").style.backgroundColor = "yellow";
            break;1
        case 2:
            document.getElementById("respuesta").innerHTML="El día es martes";
            break;
        case 3:
            document.getElementById("respuesta").innerHTML="El día es miércoles";
            break;
        case 4:
            document.getElementById("respuesta").innerHTML="El día es jueves";
            break;
        case 5:
            document.getElementById("respuesta").innerHTML="El día es viernes";
            break;
        case 6:
            document.getElementById("respuesta").innerHTML="El día es sábado";
            break;
        case 7:
            document.getElementById("respuesta").innerHTML="El día es domingo";
            break;
        default:
            document.getElementById("respuesta").innerHTML="Número no válido, ingrese un número del 1 al 7";
            break;  
        }
}