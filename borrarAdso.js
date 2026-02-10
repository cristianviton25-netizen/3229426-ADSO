function fnJuliana(){
    datoVariable=document.getElementById("adso").value
    console.log("En la llamada ingresaste el numero:",datoVariable)
}

function fnSumar() {
    numero1=document.getElementById("num1").value
    numero2=document.getElementById("num2").value

    resultadoSuma= parseInt(numero1) + parseInt(numero2)
    console.log("La suma de los datos: ", numero1, "+", numero2,"es: ", resultadoSuma)
fnSalidaParrafo(resultadoSuma);
fnAlerta(resultadoSuma);
}
function fnSalidaParrafo(resultadoSuma){
    document.getElementById("pfoSalida").innerHTML =
    "El dato ingresado fue: " + resultadoSuma; }
    
    function fnAlerta(resultadoSuma) {
    alert(`El dato ingresado en caja fue: ${resultadoSuma}`);}

function fnRestar() {
    numero1=document.getElementById("nmr1").value
    numero2=document.getElementById("nmr2").value
    
    resultadoResta= parseInt(numero1) - parseInt(numero2)
    console.log("La resta de los datos: ", numero1, "-", numero2,"es: ", resultadoResta)
fnSalidaParrafo(resultadoResta);
fnAlerta(resultadoResta);
}
function fnSalidaParrafo(resultadoResta){
    document.getElementById("pfoSalida").innerHTML =
    "El dato ingresado fue: " + resultadoResta; }
    
    function fnAlerta(resultadoResta) {
    alert(`El dato ingresado en caja fue: ${resultadoResta}`);}

function fnMultiplicacion() {
    numero1=document.getElementById("nume1").value
    numero2=document.getElementById("nume2").value

    resultadoMultiplicacion= parseInt(numero1) * parseInt(numero2)
    console.log("La multiplicación de los datos: ", numero1, "x", numero2,"es: ", resultadoMultiplicacion)
  
fnSalidaParrafo(resultadoMultiplicacion);
fnAlerta(resultadoMultiplicacion);
}
function fnSalidaParrafo(resultadoMultiplicacion){
document.getElementById("pfoSalida").innerHTML =
"El dato ingresado fue: " + resultadoMultiplicacion; }

function fnAlerta(resultadoMultiplicacion) {
alert(`El dato ingresado en caja fue: ${resultadoMultiplicacion}`);}


function fnDivision(){
    numero1=document.getElementById("Numero1").value
    numero2=document.getElementById("Numero2").value

    resultadoDivision= parseInt(numero1) / parseInt(numero2)
    console.log("La division de los datos: ", numero1, "➗", numero2,"es:", resultadoDivision)

fnSalidaParrafo(resultadoDivision);
fnAlerta(resultadoDivision);
}
function fnSalidaParrafo(resultadoDivision){
document.getElementById("pfoSalida").innerHTML =
"El dato ingresado fue: " + resultadoDivision; }

function fnAlerta(resultadoDivision) {
alert(`El dato ingresado en caja fue: ${resultadoDivision}`);}