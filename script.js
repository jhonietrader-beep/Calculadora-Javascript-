const display = document.getElementById("display");
const numeros = document.querySelectorAll('.num');
const clear = document.getElementById('clear');
const equals = document.getElementById('equals');
const add = document.getElementById('add');
const subt = document.getElementById('sub');
const mul = document.getElementById('mul');
const div  = document.getElementById('div');
const resultadoSalvo = localStorage.getItem("resultado");
let primeiroNumero = 0;
let segundoNumero = 0;
let operador = '';
let resultado = 0;
equals.addEventListener('click', function () {
    segundoNumero = Number(display.innerText);

    if (operador === '+') {
    resultado = primeiroNumero + segundoNumero;
    display.innerText = resultado;
    localStorage.setItem("resultado", resultado);
    }if (operador === '-') {
        resultado = primeiroNumero - segundoNumero;
    display.innerText = resultado;
    localStorage.setItem("resultado", resultado);
    }if (operador === '/') {
        if(segundoNumero === 0) {
            display.innerText = 'Math Error';
            resultado = null;
            return;
        }
        resultado = primeiroNumero / segundoNumero;
    display.innerText = resultado;
    localStorage.setItem("resultado", resultado);
    }
    if (operador === '*') {
        resultado = primeiroNumero * segundoNumero;
    display.innerText =resultado;
    localStorage.setItem("resultado", resultado);
    }
})
 
clear.addEventListener('click', function () {
    display.innerText = '0';
});
add.addEventListener('click', function () {

    primeiroNumero = Number(display.innerText);
    operador = '+';
    display.innerText = '0';
           
});
subt.addEventListener('click', function () {
    primeiroNumero = Number(display.innerText);
    operador = '-';
    display.innerText = '0';

});
mul.addEventListener('click', function () {
    primeiroNumero = Number(display.innerText);
    operador = '*';
    display.innerText = '0';
});
div.addEventListener('click', function () {
    primeiroNumero = Number(display.innerText);
    operador = '/';
    display.innerText = '0';
});
numeros.forEach(function(botao) {
    botao.addEventListener('click', function () {
        if(display.innerText === '0') {
        display.innerText = botao.textContent;
            

        }else {
            display.innerText = display.innerText + botao.innerText;
            
        }
        
    });
    if (resultadoSalvo !== null) {
    display.innerText = resultadoSalvo;
}
})

