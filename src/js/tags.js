(function() {
    const tagsInput = document.querySelector('#tags_input');
    if(tagsInput) {
        const tagsDiv = document.querySelector('#tags');
        const tagsInputHidden = document.querySelector('[name="tags"]');

        let tags = [];//creamos un arreglo vacio para guardar los tags

        //escuchar los cambios en el input
        tagsInput.addEventListener('keypress', guardaTag);
        
        function guardaTag(e) {
            if(e.keyCode === 44){
                if(e.target.value.trim() === '' || e.target.value < 1) {
                    return;
                }
                e.preventDefault();
                tags=[...tags,e.target.value.trim()];//trim elimina los espacios en blanco al inicio y al final
                tagsInput.value = '';
                mostrarTags();
            }
        }

            function mostrarTags() {
                tagsDiv.textContent = '';
                tags.forEach(tag => {
                    const etiqueta = document.createElement('LI');
                    etiqueta.classList.add('formulario__tag');
                    etiqueta.textContent = tag; 
                    // etiqueta.ondblclick = function() {
                    //     etiqueta.remove();
                    //     tags = tags.filter(t => t !== tag);
                    // }; esta es una manera mas corta 
                    etiqueta.ondblclick = eliminarTag;//se pone sin () para que no la llame enseguida;
                    tagsDiv.appendChild(etiqueta);
                });
                //console.log(tags);
                actualizarInputHidden();
         }

        function eliminarTag(e) {
            e.target.remove();
            tags =tags.filter(tag => tag !== e.target.textContent);//filter devuelve un nuevo arreglo con los elementos que cumplan la condicion
            actualizarInputHidden();
        }
        

         function actualizarInputHidden() { //funcion que nos sirve tanto cuando agregamos como cuando eliminamos
            //tagsInputHidden.value = tags.join(',');//join convierte el arreglo en un string separado por comas
            tagsInputHidden.value = tags.toString();//toString convierte el arreglo en un string separado por comas
    }
}


}) ()
//iffe el ultimo () es el que manda llamar a la variable