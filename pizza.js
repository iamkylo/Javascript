let numberOfGuest = 7;
let pizzaSize ;
// small <=2
// medium <=5
// large >

switch(true){
    case(numberOfGuest <=2):
    pizzaSize = "small";
    break;
    case(numberOfGuest <=5):
    pizzaSize = "medium";
    break;
    default:
    pizzaSize = "large"
}

console.log(`Order a ${pizzaSize} pizzaa for all....`)