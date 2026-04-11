const botonesAgregar = document.querySelectorAll(".btn-agregar");
const itemVacio = document.querySelector("#item_vacio");
const badge = document.querySelector(".badge");
let totalAcumulado = 0;
let cantidadItems = 0;
let total = document.querySelector("#total")
const btnVaciar = document.querySelector("#btn-vaciar");

botonesAgregar.forEach(function(boton){
    boton.addEventListener("click", function(){
        const nombre = boton.dataset.nombre;
        const precio = boton.dataset.precio;
        agregarAlCarrito(nombre,precio)
    })
})
function agregarAlCarrito(nombre, precio){
    const listaCarrito = document.querySelector("#lista-carrito")
    const li = document.createElement("li");
    li.classList.add("producto");
    const texto1 = document.createElement("span");
    texto1.textContent = `${nombre}`;
    const texto2 = document.createElement("span")
    texto2.classList.add("precio")
    texto2.textContent = `$${Number(precio).toLocaleString("es-CO")}`;
    const btnEliminar = document.createElement("button");
    btnEliminar.classList.add("btn-eliminar");
    btnEliminar.textContent = "❌"
    li.appendChild(texto1)
    li.appendChild(texto2)
    li.appendChild(btnEliminar)
    listaCarrito.appendChild(li)

    const eliminar = li.querySelector(".btn-eliminar");
    eliminar.addEventListener("click", function(){
        eliminarItem(li, precio)
    });
    itemVacio.style.display = "none";
    cantidadItems ++;
    updateBadge();
    totalAcumulado += Number(precio);
    updateTotal();
    
}
function eliminarItem(li, precio){
    li.remove();
    totalAcumulado -= precio;
    cantidadItems --;
    updateBadge();
    if(cantidadItems == 0){
        itemVacio.style.display = "block"
    }
    updateTotal();
}
function updateBadge(){
    badge.textContent = cantidadItems;

}
function updateTotal(){
    total.textContent = `$${totalAcumulado.toLocaleString("es-CO")}`
}
btnVaciar.addEventListener("click", function(){
    const listaDeProducto = document.querySelectorAll(".producto");
    listaDeProducto.forEach(function(producto){
        producto.remove();
        totalAcumulado = 0;
        cantidadItems = 0;
        updateBadge();
        updateTotal();
        itemVacio.style.display = "block"
    })
})