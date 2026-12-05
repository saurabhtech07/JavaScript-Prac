// "USe strict"; //treat all js code as modern

//number type => 1, 2, 3, 4, 5
//bigint type => 1234567890123456789012345678901234567890n
//string type => "hello", 'hello', `hello`
//boolean type => true, false
//null type => null
//undefined type => undefined
//symbol type => unique



// console.log(typeof "saurabh"); //string


// 1 : Primitive ---- types 7 : String, Number, Boolean, Null, Undefined, Symbol, BigInt

// const score = 100;
// const scoreValue = 100.3;

// const isLogged = true; 
// const outSideTemp = null;
// let userEmail;

// const id = Symbol('123')
// const anotherId = Symbol('123')
// console.log(id === anotherId); 

// const bigNumber = 32323131231232323n


// 2 : Reference(Non PRimitve)---Array, Object, Function, Date, Anything else

//array
     const heros = ["shaktiman", "naagraj", "doga", "daredevil"];

//object
     let myObj = {
    name : "saurabh",
    age : 22
    }

//function
    const myFunc = function(){
    //     console.log("hello world");
    }


//STACK (Primitives) VS HEAP (Reference) 

    let myYoutube = "saurabhyt"

    let anothername = myYoutube;
    anothername = "xyzYT";

    console.log(myYoutube);
    console.log(anothername);


     
