//Precio base de la cotización, en quetzales
var precio_base = 2000

//Valores de los recargos/edad del asegurado
var edad_18 = 0.1 // 10%
var edad_25 = 0.2 // 20%
var edad_50 = 0.3 // 30%

//Valores de los recargos/edad del cónyuge
var casado_18 = 0.1 // 10%
var casado_25 = 0.2 // 20%
var casado_50 = 0.3 // 30%

//Recargo por hijos
var hijos_recargo = 0.2 // 20%

//Recargos acumulados
var recargo = 0
var recargo_total = 0

//Precio final 
var precio_final = 0

//Mensaje para ingresar datos 
var nombre = prompt("Ingrese su nombre, por favor")
var edad = prompt("¿Cuantos años tiene? Ingrese solamente números ")

//Estado civil
var casado = prompt("¿Está casado actualmente? (si/no)")

//Comprobamos la edad del cónyuge
var edad_conyuge
if ("SI" == casado.toUpperCase()) {
  edad_conyuge = prompt("¿Qué edad tiene su esposo/a?")
}

var edad_numero = parseInt(edad)

var edad_conyuge_numero = 0
if ("SI" == casado.toUpperCase()) {
  edad_conyuge_numero = parseInt(edad_conyuge)
}

var hijos = prompt("¿Tiene hijos o hijas? (si/no)")

var cantidad_hijos


if ("SI" == hijos.toUpperCase()) {
  cantidad_hijos = prompt("¿Cuántos hijos tiene? Ingrese solamente números")
  cantidad_hijos = parseInt(cantidad_hijos)
} else {
  cantidad_hijos = 0
}


if (edad_numero >= 18 && edad_numero < 25) {
  recargo = precio_base * edad_18
  recargo_total = recargo_total + recargo
}
else if (edad_numero >= 25 && edad_numero < 50) {
  recargo = precio_base * edad_25
  recargo_total = recargo_total + recargo
}
else if (edad_numero >= 50) {
  recargo = precio_base * edad_50
  recargo_total = recargo_total + recargo
}

if ("SI" == casado.toUpperCase()) {

  if (edad_conyuge_numero >= 18 && edad_conyuge_numero < 25) {
    recargo = precio_base * casado_18
    recargo_total = recargo_total + recargo
  }
  else if (edad_conyuge_numero >= 25 && edad_conyuge_numero < 50) {
    recargo = precio_base * casado_25
    recargo_total = recargo_total + recargo
  }
  else if (edad_conyuge_numero >= 50) {
    recargo = precio_base * casado_50
    recargo_total = recargo_total + recargo
  }
}

if (cantidad_hijos > 0) {
  recargo = precio_base * hijos_recargo * cantidad_hijos
  recargo_total = recargo_total + recargo
}

precio_final = precio_base + recargo_total

//Resultado
alert("Para el asegurado: " + nombre)
alert("El recargo total será de: Q" + recargo_total)
alert("El precio final será de: Q" + precio_final)
