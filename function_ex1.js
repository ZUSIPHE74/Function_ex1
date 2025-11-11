// TODO: Create a function called ‘multiply’ that will take in 3 parameter and multiply all 3 numbers together. Note: The argument passed must NOT be the same number.
function multiply(a, b, c) 
{
    return a * b * c;
}
 // TODO: Create a function expression called ‘convertToSeconds’ that takes in a number of minutes as an argument and returns the amount in seconds. ***Do not use a console.log() inside of the function***
const convertToSeconds = function(minutes) 
{
    return minutes * 60;
}
 // TODO: Create a function called fahrenheitToCelsius that takes the temperature as an parameter and returns the equivalent temperature in Celsius. ***Do not use a console.log() inside of the function***
function fahrenheitToCelsius(fahrenheit) 
{
    return (fahrenheit - 32) * 5 / 9;
}
 // TODO: Create a function that takes a string as a parameter and returns the reverse of the string. ***Do not use a console.log() inside of the function ***
function reverseString(word) 
{
    return word.split('').reverse().join('');
}
//TODO: Create a function that takes in a string and returns the number of Vowels in the sentence. E.g. countVowels(‘Javascript’) //output =3 ***Do not use a console.log() inside of the function*** 
function countVow()
{
    const vowels = 'aeiouAEIOU';
    let count = 0;
}
 // TODO: Create a “isPrime” function that takes a number as a parameter and returns true if the number is prime, and false otherwise. Make sure to test your code with 4 numbers
// for (let char of str) 
//     if (vowels.includes(char)) 
//     {
//         count++


console.log(multiply(2, 3, 4)); // 24
console.log(convertToSeconds(5)); // 300
console.log(fahrenheitToCelsius(100)); 
console.log(reverseString("Hello World")); // "dlroW olleH"
console.log(countVow("Javascript")); // 3         