let name = prompt("pleas enter your name :");
let classe = prompt("pleas enter your class :");
let arabic = Number( prompt("pleas enter your mark for arabic language :")) ;
let chemistry = Number( prompt("pleas enter your mark for chemistry :")) ;
let english = Number( prompt("pleas enter your mark for english language :")) ;
let low= Number( prompt("pleas enter your mark for the low :")) ;
console.log("//////////////student informaition////////////");
console.log(`student name : ${name}`);
console.log(`class : ${classe}`);
console.log(`the arabic mark is : ${arabic}`);
console.log(`the chemistry mark is : ${chemistry}`);
console.log(`the englisg mark is : ${english}`);
console.log(`the low mark is : ${low}`);
console.log("////////the result is :////////////");
// task1 finished
let total = arabic + chemistry + english + low ;
console.log(`the total is = ${total}`);
let average = total / 4 ;
console.log(`the average is = ${average}`);
// task2 is finished
let maxmarks = 400 ;
let percentag = ( total / maxmarks ) * 100 ;
console.log(`the percentag = ${percentag} %`)
let grade ;
if(percentag >= 90){
    grade = "a";

}
else if(percentag >= 80){
    grade= "b";
}
else if(percentag >= 70){
    grade= "c";
}
else if(percentag >= 60){
grade= "d";
}
else{ grade= f ;}
console.log(`student level is  : ${grade}`);
// task 3 is finished 

console.log("Subject Performance :");
let i = 0;
let x = 0;
if(arabic>=40){
    console.log(`the student passed in arabic an the mark is : ${arabic}`);
    i+=1 ;
}
else{
    console.log(`the student failed in arabic an the mark is : ${arabic}`);
    x+=1;
}
if(chemistry>=40){
    console.log(`the student passed in chemistry and the mark is : ${chemistry}`);
    i+=1 ;
}
else{
    console.log(`the student failed in chemistry and the mark is : ${chemistry}`);
    x+=1;
}
if(english>=40){
    console.log(`the student passed in english and the mark is : ${english}`);
    i+= 1;
}
else{
    console.log(`the student failed in english and the mark is : ${english}`);
    x+=1;
}
if(low>=40){
    console.log(`the student passed in low and the mark is : ${low}`);
    i+=1 ;
}
else{
    console.log(`the student failed in low and the mark is : ${low}`);
    x+=1;
}
 console.log("///////////////summary//////////////////");
 console.log(`the student passed on : ${i} subjects`);
 console.log(`the student failed on : ${x} subjects`);
 //task 4 is finished //////////////////////////////
 let excellents = false ;
 if(average>=85){
    console.log(`the average is : ${average} thus,the student is eligible for the scholarship`);
    excellents = !excellents;
 } else{
    console.log(`the average is : ${average} thus,the student isnot eligible for the scholarship`);

 }
 console.log(excellents);
// switch(average){
//     case average=90 : 
//        excellents = !excellents;
//         console.log(`the average is : ${average} thus,the student is eligible for the scholarship`);
// break;
// case average=85 :
//     excellents = excellents;
//     console.log(`the average is : ${average} thus,the student isnot eligible for the scholarship`);
//     break ;
// }


// performance category/////
let p ;
    switch(grade){
        case grade="a" :
p= "excellent";
break;
case grade = "b" :
    p= "Good" ;
    break ;
    case grade = "c":
    case grade = "d":
        p= "poor"
    break;
    }
    console.log(`the performance category is : ${p}`);

    ///// task 6 is finished ///////