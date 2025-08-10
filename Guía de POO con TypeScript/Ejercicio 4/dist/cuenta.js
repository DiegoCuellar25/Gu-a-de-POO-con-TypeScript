class Cuenta {
    constructor(nombre, cantidad, tipoCuenta, numeroCuenta) {
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.tipoCuenta = tipoCuenta;
        this.numeroCuenta = numeroCuenta;
    }
    depositar() {
        if (this.cantidad < 5) {
            return "El valor a depositar debe ser mayor a $5.00";
        }
        return `Se ha depositado correctamente $${this.cantidad.toFixed(2)}`;
    }
    retirar(valor) {
        if (valor < 5) {
            return "El valor a retirar debe ser mayor a $5.00";
        }
        if (valor > this.cantidad) {
            return "No hay suficiente saldo en la cuenta";
        }
        this.cantidad -= valor;
        return `Has retirado $${valor.toFixed(2)}. Saldo restante: $${this.cantidad.toFixed(2)}`;
    }
    mostrarDatos() {
        return `Nombre: ${this.nombre} <br> Tipo de cuenta: ${this.tipoCuenta} <br> Número de cuenta: ${this.numeroCuenta}`;
    }
}
export default Cuenta;
