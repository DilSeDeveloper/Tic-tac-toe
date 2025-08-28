// // const employee={
//     calcTax(){
//         console.log("tax rate is 10%");
//     },
// };
// const KaranArjun={
//     salary:50000,
// };
// KaranArjun.__proto__=employee;

// class ToyotaCar {
//     start() {
//         console.log("start");
//     }
//     stop() {
//         console.log("stop");
//     }
//     setBrand(brand){
//         this.BrandName= brand;
//     }
// }
// let fortuner= new ToyotaCar();
// fortuner.setBrand("fortuner");
//...............................About the classes.........................................
// class person{
//     constructor(){
//         this.species="homo-sapiens";
//     }
//     eat(){
//         console.log("eat");
//     }
// }
// class engineer extends person{
//     constructor(branch){
//         super();
//         this.branch=branch;
//     }
//     work(){
//         super.eat();
//         console.log("solve probelms build something");
//     }
// }
// let engObj= new engineer("Chemical Engineer");

let DATA= "secret information";
class user{
    constructor(name,email){
        this.name= name;
        this.email=email;
    }
    viewData(){
        console.log("data= ",DATA);
    }
}
let student1= new user("shradha","abc@email.com");
let student2= new user("saumya","saumya@gmail.com");