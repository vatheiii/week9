function challenge2(number) {
let reversed = [];
for (i=number.length - 1; i >= 0; i--){
    reversed.push(number[i]);
}
return reversed;}

console.log(challenge2([1,2,3,4,5]));