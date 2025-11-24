class CarritoCompras {

constructor(){
    this.carrito = []
}

agregarProducto(producto){
    this.carrito.push(producto)
}

calcularTotal(){
    return this.carrito.reduce((acum, producto) => acum = acum + producto.precio, 0)
}

aplicarDescuentos(porcentaje){

        const total = this.calcularTotal();
        const descuento = (total * porcentaje) / 100;
        return total - descuento;
      
}
}




module.exports = CarritoCompras