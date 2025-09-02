// En este archivo no utilizamos el evento "DOMContentLoaded", ya que se colocó el atributo "defer" en la importación del script,
// que nos soluciona el problema de los elementos no cargados del DOM. Más info => https://www.w3schools.com/tags/att_script_defer.asp

const DATA_URL = "json/data.json"; // URL que contiene los datos que queremos mostrar

const container = document.getElementById("container"); // "Traemos" utilizando el DOM el div de id "container" para colocar la información en él

/**
 * Función que recibe por parámetro un array con los datos que se mostrarán en el DOM
 * Los datos se mostrarán dentro del div de id "container" y por cada ítem se está creando un nuevo párrafo donde se
 * imprime el campo "name" y el campo "lastname" separados por un espacio
 */
function showData(dataArray) {
  // El for itera sobre los elementos del array
  for (const item of dataArray) {
    // En la siguiente línea se utilizan "backticks" para armar el String. Más info => https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Template_literals
    container.innerHTML += `<p> ${item.name} ${item.lastname} </p>`; // Se concatena cada párrafo de la manera que queremos mostrarlo al innerHTML del contenedor
  }
}

// Escribe el código necesario para realizar el fetch al archivo con los datos y mostrar los estudiantes con la función showData

fetch(DATA_URL) // Inicia una solicitud fetch al JSON que nos dan, lo que devuelve una promesa
  .then(response => { // Si la promesa se cumple, recibe response como argumento y sigue
    if (!response.ok) { // Como response.ok es un booleano, y con ! se niega, es para ver si la respuesta es !true -> false -> respuesta no exitosa
      throw new Error("Problema al obtener el JSON"); // Como la respuesta no es exitosa, se rechaza la promesa y se "tira" un error que lo "atrappa" el .catch de la línea 35
    }
    return response.json(); // En caso que la respuesta sea exitosa, llama a response.json, lo que lee la respuesta y lo convierte en un objeto JavaScript (como si usara parse) y una promesa que se resuelve con el JSON parseado
  })

  .then(data => { // Este se ejecuta cuando la promesa de response.json() se resuelve. Recibe el objeto data, que es lo que resulta de parsear el JSON
    showData(data.students) // Usa la función showData para que muestre la propiedad students del objeto data
  })

  .catch(error => { // El bloque para manejar los errores, como el throw de la línea 26
    console.error("Problema al cargar los datos del JSON", error);  // Imprime el mensaje de error en la consola del navegador
    container.innerHTML = "No se pudieron cargar los datos";  // Modifica el html del container para mostrarle el mensaje al usuario
  });
