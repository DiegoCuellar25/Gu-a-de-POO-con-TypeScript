import Cuenta from './cuenta';

window.onload = () => {
  const nombreInput = document.getElementById('nombre') as HTMLInputElement;
  const cantidadInput = document.getElementById('cantidad') as HTMLInputElement;
  const tipoCuentaInput = document.getElementById('tipoCuenta') as HTMLInputElement;
  const numeroCuentaInput = document.getElementById('numeroCuenta') as HTMLInputElement;

  const btnDepositar = document.getElementById('btnDepositar')!;
  const btnRetirar = document.getElementById('btnRetirar')!;
  const btnMostrar = document.getElementById('btnMostrar')!;

  const valorRetirarInput = document.getElementById('valorRetirar') as HTMLInputElement;

  const resultadoDiv = document.getElementById('resultado')!;

  let cuenta: Cuenta | null = null;

  btnDepositar.addEventListener('click', () => {
    if (!nombreInput.value || !cantidadInput.value || !tipoCuentaInput.value || !numeroCuentaInput.value) {
      resultadoDiv.innerHTML = "Por favor completa todos los campos para crear la cuenta.";
      return;
    }

    cuenta = new Cuenta(
      nombreInput.value,
      Number(cantidadInput.value),
      tipoCuentaInput.value,
      numeroCuentaInput.value
    );

    resultadoDiv.innerHTML = cuenta.depositar();
  });

  btnRetirar.addEventListener('click', () => {
    if (!cuenta) {
      resultadoDiv.innerHTML = "Primero crea una cuenta y deposita.";
      return;
    }

    const valorRetirar = Number(valorRetirarInput.value);
    if (isNaN(valorRetirar)) {
      resultadoDiv.innerHTML = "Ingresa un valor válido para retirar.";
      return;
    }

    resultadoDiv.innerHTML = cuenta.retirar(valorRetirar);
  });

  btnMostrar.addEventListener('click', () => {
    if (!cuenta) {
      resultadoDiv.innerHTML = "Primero crea una cuenta.";
      return;
    }
    resultadoDiv.innerHTML = cuenta.mostrarDatos();
  });
};
