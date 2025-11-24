const CarritoCompras = require("./index")






describe("CarritoCompras", () => {
    
    it("debe verificar si el array esta vacio", () =>{
        const nuevoCarrito = new CarritoCompras();

        expect(Array.isArray(nuevoCarrito.carrito)).toBe(true);
        expect(nuevoCarrito.carrito).toEqual([]);
     });
  });

describe("Productos del carrito", () => {
    it("agregar correctamente los productos al carrito", () => {
        const nuevoCarrito = new CarritoCompras();

        const producto = { nombre: 'Producto 1', precio: 50 };
        nuevoCarrito.agregarProducto(producto);

    expect(nuevoCarrito.carrito).toContain(producto);
    });

    it("debe incrementar la cantidad de productos en el carrito", ()=> {
        const nuevoCarrito = new CarritoCompras();

        const producto = { nombre: 'Producto 1', precio: 50 };
        nuevoCarrito.agregarProducto(producto);

        expect(nuevoCarrito.carrito.length).toBe(1);
    });

    it("debe contener las propiedades correctas en cada producto", () => {
        const nuevoCarrito = new CarritoCompras();
        const producto = { nombre: 'Producto 1', precio: 50 };
    
        nuevoCarrito.agregarProducto(producto);
    
        expect(nuevoCarrito.carrito[0]).toHaveProperty('nombre');
        expect(nuevoCarrito.carrito[0]).toHaveProperty('precio');
      });
});
  
    describe("CalcularTotal", ()=>{
        it("Calcula el total de la compra sumando el total de los precios del carrito", () =>{
            const nuevoCarrito = new CarritoCompras();
            
            const productos = [
                {
                    nombre:"Producto 1",
                    precio: 100
                },
                {
                    nombre:"Producto 2",
                    precio: 500
                },
                {
                    nombre:"Producto 3",
                    precio: 400
                }
            ];
            
            productos.forEach(producto => nuevoCarrito.agregarProducto(producto));

            expect(nuevoCarrito.calcularTotal()).toBe(1000);
        });
    });


    describe("Descuentos", ()=> {
    
        it("Aplica correctamente un descuento del 10%", () => {
            const nuevoCarrito = new CarritoCompras();
            nuevoCarrito.agregarProducto({ nombre: "Producto 1", precio: 100 });
            nuevoCarrito.agregarProducto({ nombre: "Producto 2", precio: 200 });
    
           
            expect(nuevoCarrito.aplicarDescuentos(10)).toBe(270);
        });
    });




