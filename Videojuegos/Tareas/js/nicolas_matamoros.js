// Nombre: Carlo Nicolas Matamoros Mendez
// Matrícula: A01782733

// 1. Función que encuentra el primer carácter que no se repite
export function firstNonRepeating(str) {
  if (str === "") return undefined;
  
  const charCount = {};
  
  // Contar frecuencia de cada uno
  for (let char of str) {
    charCount[char] = (charCount[char] || 0) + 1;
  }
  
  // Encontrar el primer carácter con frecuencia 1
  for (let char of str) {
    if (charCount[char] === 1) {
      return char;
    }
  }
  
  return undefined;
}

// 2. Bubble sort
export function bubbleSort(arr) {
  if (arr.length === 0) return [];
  
  const result = [...arr]; // Crear copia del arreglo
  const n = result.length;
  
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (result[j] > result[j + 1]) {
        // Intercambiar elementos
        [result[j], result[j + 1]] = [result[j + 1], result[j]];
      }
    }
  }
  
  return result;
}

// 3a. Función que invierte un arreglo y regresa uno nuevo
export function invertArray(arr) {
  const result = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }
  return result;
}

// 3b. Función que invierte un arreglo en el mismo lugar
export function invertArrayInplace(arr) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left < right) {
    // Intercambiar elementos
    [arr[left], arr[right]] = [arr[right], arr[left]];
    left++;
    right--;
  }
  
  return arr;
}

// 4. Función que capitaliza la primera letra de cada palabra
export function capitalize(str) {
  if (str === "") return "";
  
  return str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

// 5. Función que calcula el máximo común divisor
export function mcd(a, b) {
  // Algoritmo de Euclides
  a = Math.abs(a);
  b = Math.abs(b);
  
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

// 6. Función que convierte texto a Hacker Speak
export function hackerSpeak(str) {
  const hackerMap = {
    'a': '4',
    'e': '3',
    'i': '1',
    'o': '0',
    's': '5',
    'A': '4',
    'E': '3',
    'I': '1',
    'O': '0',
    'S': '5'
  };
  
  return str.split('').map(char => hackerMap[char] || char).join('');
}

// 7. Función que encuentra todos los factores de un número
export function factorize(num) {
  if (num === 0) return [];
  
  const factors = [];
  
  for (let i = 1; i <= num; i++) {
    if (num % i === 0) {
      factors.push(i);
    }
  }
  
  return factors;
}

// 8. Función que elimina duplicados de un arreglo
export function deduplicate(arr) {
  const result = [];
  const seen = new Set();
  
  for (let item of arr) {
    if (!seen.has(item)) {
      seen.add(item);
      result.push(item);
    }
  }
  
  return result;
}

// 9. Función que encuentra la longitud de la cadena más corta
export function findShortestString(arr) {
  if (arr.length === 0) return 0;
  
  let shortest = arr[0].length;
  
  for (let str of arr) {
    if (str.length < shortest) {
      shortest = str.length;
    }
  }
  
  return shortest;
}

// 10. Función que verifica si una cadena es un palíndromo
export function isPalindrome(str) {
  // Limpiar la cadena
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  const reversed = cleaned.split('').reverse().join('');
  
  return cleaned === reversed;
}

// 11. Función que ordena cadenas alfabéticamente
export function sortStrings(arr) {
  return [...arr].sort();
}

// 12. Función que calcula promedio y moda de una lista
export function stats(arr) {
  if (arr.length === 0) return [0, 0];
  
  // Calcular promedio
  const sum = arr.reduce((acc, num) => acc + num, 0);
  const average = sum / arr.length;
  
  // Calcular moda
  const frequency = {};
  let maxFreq = 0;
  let mode = arr[0];
  
  for (let num of arr) {
    frequency[num] = (frequency[num] || 0) + 1;
    
    if (frequency[num] > maxFreq) {
      maxFreq = frequency[num];
      mode = num;
    }
  }
  
  return [average, mode];
}

// 13. Función que encuentra la cadena más frecuente
export function popularString(arr) {
  if (arr.length === 0) return "";
  
  const frequency = {};
  let maxCount = 0;
  let mostPopular = arr[0];
  
  for (let str of arr) {
    frequency[str] = (frequency[str] || 0) + 1;
    
    if (frequency[str] > maxCount) {
      maxCount = frequency[str];
      mostPopular = str;
    }
  }
  
  return mostPopular;
}

// 14. Función que verifica si un número es potencia de 2
export function isPowerOf2(num) {
  if (num <= 0) return false;
  
  // Un número es potencia de 2 si solo tiene un bit encendido
  return (num & (num - 1)) === 0;
}

// 15. Función que ordena números en orden descendente
export function sortDescending(arr) {
  return [...arr].sort((a, b) => b - a);
}

// Pruebas de las funciones
if (import.meta.url === `file://${process.argv[1]}`) {
  console.log('=== PRUEBAS DE FUNCIONES ===\n');

  console.log('1. firstNonRepeating("abacddbec"):', firstNonRepeating('abacddbec'));

  console.log('\n2. bubbleSort([5, 2, 8, 1, 9]):', bubbleSort([5, 2, 8, 1, 9]));

  console.log('\n3a. invertArray([1, 2, 3, 4, 5]):', invertArray([1, 2, 3, 4, 5]));
  const arrInplace = [1, 2, 3, 4, 5];
  invertArrayInplace(arrInplace);
  console.log('3b. invertArrayInplace([1, 2, 3, 4, 5]):', arrInplace);

  console.log('\n4. capitalize("javascript es divertido"):', capitalize('javascript es divertido'));

  console.log('\n5. mcd(48, 18):', mcd(48, 18));

  console.log('\n6. hackerSpeak("Javascript es divertido"):', hackerSpeak('Javascript es divertido'));

  console.log('\n7. factorize(12):', factorize(12));

  console.log('\n8. deduplicate([1, 0, 1, 1, 0, 0]):', deduplicate([1, 0, 1, 1, 0, 0]));

  console.log('\n9. findShortestString(["hola", "hi", "buenos dias"]):', findShortestString(['hola', 'hi', 'buenos dias']));

  console.log('\n10. isPalindrome("anita lava la tina"):', isPalindrome('anita lava la tina'));

  console.log('\n11. sortStrings(["manzana", "banana", "cereza"]):', sortStrings(['manzana', 'banana', 'cereza']));

  console.log('\n12. stats([8, 4, 2, 6, 8, 13, 17, 2, 4, 8]):', stats([8, 4, 2, 6, 8, 13, 17, 2, 4, 8]));

  console.log('\n13. popularString(["hola", "mundo", "hola", "javascript"]):', popularString(['hola', 'mundo', 'hola', 'javascript']));

  console.log('\n14. isPowerOf2(16):', isPowerOf2(16));
  console.log('    isPowerOf2(15):', isPowerOf2(15));

  console.log('\n15. sortDescending([5, 2, 8, 1, 9]):', sortDescending([5, 2, 8, 1, 9]));
}