function llenarlistadesplegable(){
    datosOpciones.forEach(opicionData =>{
        nuevaOpcion.value = opcionData.value;
        nuevaOpcion.textContenet = opcionData.text;

        selectElement.appendChild(nuevaOpcion);
      })
}
llenarlistadesplegable();
selectElement.addEventListener('change', function(){
    console.log('opcion seleccionada: ${this.value}');
alert('has selecionado: ${this.options[thid.selectedIndex].text}?')
    });
    
document.getElementById("opciones-lista").addEventListener("change", function() {
    const url = this.value;

    if (url !== "") {
        window.location.href = url;  // Redirige al instante
    }
});
const select = document.getElementById("opciones-lista");
select.addEventListener("change",function () {
    const link =this.value;
    if (link !=="") {window.location.href= link;}
});
document.getElementById('btn-reservar').addEventListener('click', function() {
    var seleccion = document.getElementById('opciones-lista').value;
    if (seleccion !== '') {
        window.location.href = seleccion;
    } else {
        alert('Por favor, selecciona una opción');
    }
});

document.getElementById().onclick = function(e) {
    e.preventDefault();
   
};
