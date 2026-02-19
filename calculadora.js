let numero1
let numero2
let operador
let total

numero1 = Number(prompt ('Digite um numero:'));
operador = prompt ('Digite \n1.Soma \n2.Subtracao \n3.Multiplicacao \n4.Divisao');


if (operador > 4 || operador < 1){
    alert ('Digite um operador entre 1 e 4');
} 
else {
  numero2 = Number(prompt ('Digite outro numero:'));

  if (operador == 1){
    total = numero1 + numero2 
    alert(`O resultado é igual a ${total}`);
  }

  else if (operador == 2){
    total = numero1 - numero2
      alert(`O resultado é igual a ${total}`);
  }

  else if  (operador == 3){
    total = numero1 * numero2
    alert(`O resultado é igual a ${total}`);
  }

  else if(numero2 == 0 && operador == 4) {
      alert('Nao pode ter divisao com o numero 0');
  }

   else {
    total = numero1 / numero2
      alert(`O resultado é igual a ${total}`);
  }
  
}
