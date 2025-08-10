class Calculadora {
  sumar(a: number, b: number): number {
    return a + b;
  }
  restar(a: number, b: number): number {
    return a - b;
  }
  multiplicar(a: number, b: number): number {
    return a * b;
  }
  dividir(a: number, b: number): number {
    if (b === 0) throw new Error("No se puede dividir por cero");
    return a / b;
  }
  potencia(base: number, exponente: number): number {
    return Math.pow(base, exponente);
  }
  factorial(n: number): number {
    if (n < 0) throw new Error("No existe factorial para números negativos");
    if (n === 0 || n === 1) return 1;
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
  }
}

const calc = new Calculadora();

window.onload = () => {
  const num1Input = document.getElementById('num1') as HTMLInputElement;
  const num2Input = document.getElementById('num2') as HTMLInputElement;
  const operacionSelect = document.getElementById('operacion') as HTMLSelectElement;
  const resultadoDiv = document.getElementById('resultado')!;
  const btn = document.getElementById('calcularBtn')!;

  operacionSelect.addEventListener('change', () => {
    if (operacionSelect.value === 'factorial') {
      num2Input.style.display = 'none';
    } else {
      num2Input.style.display = 'block';
    }
    resultadoDiv.textContent = '';
  });

  btn.addEventListener('click', () => {
    resultadoDiv.textContent = '';
    try {
      const num1 = Number(num1Input.value);
      const num2 = Number(num2Input.value);

      let resultado: number;

      switch (operacionSelect.value) {
        case 'sumar':
          resultado = calc.sumar(num1, num2);
          break;
        case 'restar':
          resultado = calc.restar(num1, num2);
          break;
        case 'multiplicar':
          resultado = calc.multiplicar(num1, num2);
          break;
        case 'dividir':
          resultado = calc.dividir(num1, num2);
          break;
        case 'potencia':
          resultado = calc.potencia(num1, num2);
          break;
        case 'factorial':
          resultado = calc.factorial(num1);
          break;
        default:
          throw new Error("Operación desconocida");
      }

      resultadoDiv.textContent = `Resultado: ${resultado}`;
    } catch (error: any) {
      resultadoDiv.textContent = `Error: ${error.message}`;
    }
  });

  // Inicializar visibilidad de num2
  if (operacionSelect.value === 'factorial') {
    num2Input.style.display = 'none';
  }
};
