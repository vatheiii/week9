function challenge3(number){
    let sum = 0;
    for(let i = 0; i < number.length; i++){
        sum += number[i];
    }
    return sum/number.length;
}

console.log(challenge3([85, 90, 78, 92]));