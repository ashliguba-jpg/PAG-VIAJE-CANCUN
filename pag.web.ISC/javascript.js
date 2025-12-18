
document.getElementById().onclick = function(e) {
    e.preventDefault();
   
};



llenarlistadesplegable();
selectElement.addEventListener('change', function(){
    console.log('opcion seleccionada: ${this.value}');
alert('has selecionado: ${this.options[thid.selectedIndex].text}?')
    });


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
    