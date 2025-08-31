document.querySelector('button').addEventListener('click', () => { 
  alert('¡Botón clickeado!'); 
}); 
 const numeros = [1, 2, 3, 4];   
const dobles = numeros.map(num => num * 2); // [2, 4, 6, 8]   
 
const persona = { nombre: 'Ana', edad: 25 };   
console.log(persona.nombre); // Ana
console.log(persona.edad); // 25   