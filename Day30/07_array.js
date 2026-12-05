//ARRAY

const myArr = [1, 2, 3, 4, 5];


const myArr2 = new Array(1, 2, 3, 4, 5);
// console.log(myArr2[0]);


//array method

myArr.push(6); //add element at the end
myArr.pop(); //remove element from the end
myArr.unshift(9); //add element at the start
myArr.shift(); //remove element from the start


// console.log(myArr.includes(3)); //check if element is present or not
// console.log(myArr.indexOf(3)); //return index of element

const newArr = myArr.join()

// console.log(myArr);
// console.log( newArr);

// console.log("A ", myArr);
// const myn1 = myArr.slice(1, 3); //return new array from index 1 to 4

// console.log(myn1);
// console.log("B ", myArr);

// const myn2 = myArr.splice(1, 3);
// console.log(myn2);



const marvel_heros = ["thor", "ironman", "spiderman", "hulk", "captain america"];

const dc_heros = ["superman", "batman", "flash", "aquaman", "wonder woman"];

// marvel_heros.push(dc_heros)
// console.log(marvel_heros);

// const all_heros = marvel_heros.concat(dc_heros);
const all_heros = [...marvel_heros, ...dc_heros];
// console.log(all_heros);




const anotherArr = [1, 2, 3,[4, 5, 6], 7, [8, 9]];

const real_another_array = anotherArr.flat(Infinity); //flat method is used to remove the nested array
console.log(real_another_array);


