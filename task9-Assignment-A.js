// Check whether a string is a palindrome, ignoring case and spaces.


let a=prompt("plz enter your name to check it is palindrome or not ").toLowerCase().trim()

let word1=[];

for(let i=a.length-1;i>=0;i--){

    word1.push(a[i])

}

let count=0;

for(let i=0;i<=a.length-1;i++){

    if(a[i]==word1[i]){
        count++;
    }
}
if(count==word1.length){

    console.log("this is a palindrome")
}else{

    console.log("this is not a plaindrome")
}