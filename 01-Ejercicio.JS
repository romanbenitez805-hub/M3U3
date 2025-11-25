


function calcularPromedio(nota1, nota2) {
    const promedio = (nota1 + nota2) / 2;
    return promedio;
}

const nota1 = 8;
const nota2 = 5;
const materia = "fisica";

const notafinal = calcularPromedio(nota1, nota2);


console.log(`La nota final de la materia de ${materia} es ${notafinal}`);

console.log(`La nota del primer trabajo es ${nota1} y del segundo trabajo es ${nota2}`);
