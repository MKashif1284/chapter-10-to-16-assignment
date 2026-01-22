/* Chapter 10 to 13 */ 
// /* 1. Write a program that takes a character (number or string) 
// in a variable & checks whether the given input is a
// number, uppercase letter or lower case letter. (Hint: ASCII
// codes:- A=65, Z=90, a=97, z=122). */
// var mychar = prompt("Enter a single character")
// const asciiValue = mychar.charCodeAt(0);
// if(asciiValue>=65 && asciiValue<=90){
// console.log(mychar +`is a uppercase letter` )
// }else if(asciiValue>=97 && asciiValue<=122){
//     console.log(mychar + `is a lowercase letter`)
// }else if(asciiValue>=48 && asciiValue<=57){
//     console.log(mychar + `is  a number`)
// }else {
//     console.log(mychar + `is not a number, uppercase, or lowercase letter`);

// }
// /* 2. Write a JavaScript program that accept two integers and 
// display the larger. Also show if the two integers are equal. */
// var first = Number(prompt("Enter first number"))
// var second = Number(prompt("Enter second number"))
// if(first === second){
// console.log("both numbers are equal")
// }else if(first>second){
//     console.log(first + " is larger than " + second)
// }else{
//     console.log(second + " is larger than " + first)
// }
// /*3. Write a program that takes input a number from user & 
// state whether the number is positive, negative or zero. */
// var number = Number(prompt("Enter a number"))
// if(number>0){
//     console.log(number + " is a positive number")
// }else if(number<0){
//     console.log(number + " is a negative number")
// }else {
//     console.log("Number is zero")
// }
/* 4. Write a program that takes a character (i.e. string of 
length 1) and returns true if it is a vowel, false otherwise */
// var char = prompt("Enter a string")
// if (char.length == 1 && (char == 'a' && 'e' && 'i' && 'o' && 'u')) {
//     console.log(char + " is a vowel");
// } else {
//     console.log(char + " is not a vowel OR String is more than one character long");
// }
// /* 5. Write a program that 
// a. Store correct password in a JS variable. 
// b.  Asks user to enter his/her password 
// c.  Validate the two passwords: 
// i. 
// Check if user has entered password. If not, then 
// give message “ Please enter your password” 
// ii. 
// Check if both passwords are same. If they are 
// same, show message “Correct! The password you 
// entered matches the original password”. Show 
// “Incorrect password” otherwise. */
// var correctPass = 12345
// var userPass = prompt("Enter your password")
// if (userPass == "") {
//     console.log("Please enter your password")
// } else if (userPass !="" &&  userPass == correctPass) {
//     console.log("Correct! The password you entered matches the original password");
// } else {
//     console.log("Incorrect password");
// }
// /* 6. This if/else statement does not work. Try to fix it: 
// var greeting; 
// var hour = 13; 
// if (hour < 18) { 
// greeting = "Good day"; 
// else 
// greeting = "Good evening"; 
// } */
// var greeting; 
// var hour = 13; 
// if (hour < 18) { 
// greeting = "Good day"
// }else {
// greeting = "Good evening"; 
// }
// /* 7. Write a program that takes time as input from user in 24 
// hours clock format like: 1900 = 7pm. Implement the 
// following case using if, else & else if statements */
// var time = prompt("Enter the time in 24 hrs clock like 1900")
// if(time>= '0000' && time < 1200){
//     console.log("Good morning");
//     }else if(time>= 1200 && time < 1700){
//     console.log("Good afternoon");
//     }else if(time>= 1700 && time < 2100){
//     console.log("Good evenig");
//     }else if(time>= 2100 && time <= 2359){
//     console.log("Good night");
//     }else{
//         console.log("Incorrect time entered");
//         }

/* Chapter 14 to 16 */
// /* 1. Declare an empty array using JS literal notation to store 
// student names in future. */
// const arr = []
// /* Declare an empty array using JS literal notation to store 
// student names in future. */
// var arr = []
// /* 3. Declare and initialize a strings array. */
// var strArray = ["ali", "Ahmer", "Hussain"]
// /* 4.  Declare and initialize a numbers array. */
// var numArray [1,3,5,7,9]
// /* 5.  Declare and initialize a boolean array. */
// var booleanArray =[true, false]
// /* 6. Declare and initialize a mixed array. */
// var mixedArray =["Ali", 12, true ]
// /* 7. Declare and Initialize an array and store available 
// education qualifications in Pakistan (e.g. SSC, HSC, BCS, 
// BS, BCOM, MS, M. Phil., PhD). Show the listed 
// qualifications in your browser */
// var eduQualifications = ['SSC', 'HSC', 'BCS','BS', 'BCOM', 'MS', 'M. Phil.', 'PhD']
// console.table(eduQualifications)
// /* 8. Write a program to store 3 student names in an array.Take 
// another array to store score of these three students. 
// Assume that total marks are 500 for each student, display 
// the scores & percentages of students */
// var studentNames= ["Ali", "Ahmed", "Izhaan"]
// var studentMarks= [350, 400, 485]
// var studentPer = [((studentMarks[0]/500)*100),((studentMarks[1]/500)*100), ((studentMarks[2]/500)*100)]
// console.log("Score of " + studentNames[0] + " is " + studentMarks[0]+ '. Percentage: ' + studentPer[0]);
// console.log("Score of " + studentNames[1] + " is " + studentMarks[1]+ '. Percentage: ' + studentPer[1]);
// console.log("Score of " + studentNames[2] + " is " + studentMarks[2]+ '. Percentage: ' + studentPer[2]);
// /* 9. Initialize an array with color names. Display the array 
// elements in your browser. 
// a. Ask the user what color he/she wants to add to the 
// beginning & add that color to the beginning of the array. 
// Display the updated array in your browser. 
// b. Ask the user what color he/she wants to add to the end 
// & add that color to the end of the array. Display the 
// updated array in your browser. 
// c. Add two more color to the beginning of the array. 
// Display the updated array in your browser. 
// d. Delete the first color in the array. Display the updated 
// array in your browser. 
// e. Delete the last color in the array. Display the updated 
// array in your browser. 
// f. Ask the user at which index he/she wants to add a color 
// & color name. Then add the color to desired 
// position/index. . Display the updated array in your 
// browser. 
// g. Ask the user at which index he/she wants to delete 
// color(s) & how many colors he/she wants to delete. Then 
// remove the same number of color(s) from user-defined 
// position/index. . Display the updated array in your 
// browser. */
// var colorArray= ['Red', 'Green', 'Blue']
// console.table(colorArray)
// var choice = prompt('Do you want to enter a color in the begining of the array? Press y for yes or n for No')
// if(choice = 'y'){
//     colorArray.unshift('Purple')
//     console.table(colorArray);
// }
// var choice = prompt('Do you want to enter a color at the end of the array? Press y for yes or n for No')
// if(choice = 'y'){
// colorArray.push('Yellow')
// console.table(colorArray);
// }
// var choice = prompt('Do you want to enter two colors in the begining of the array? Press y for yes or n for No')
// if(choice = 'y'){
// colorArray.unshift('Grey', 'Brown')
// console.table(colorArray);
// }
// colorArray.shift()
// console.table(colorArray);
// colorArray.pop()
// console.table(colorArray)
// var choice = prompt('Do you want to enter a color on any index of the array? Press y for yes or n for No')
// if(choice = 'y'){
// var a = Number(prompt("Enter the index no. where you want to add color?"))
// var b = prompt("Enter the color name you want to add")
// colorArray.splice(a, 0 , b)
// console.table(colorArray);
// }
// var choice = prompt('Do you want to replace colors with the existing colors of the array? Press y for yes or n for No')
// if(choice = 'y'){
// var a = Number(prompt("Enter the no. of colors you want add"))
// var b = Number(prompt("Enter the index no. where you want to add color?"))
// var c = prompt("Enter the color name you want to add")
// colorArray.splice(b, a , c)
// console.table(colorArray);
// }
// /* 10. Write a program to store student scores in an array & 
// sort the array in ascending order using Array’s sort 
// method. */
// var studentScore = [300,450, 500,180, 90]
// studentScore.sort((a,b) => a-b)
// console.table(studentScore)
// /* 11.Write a program to initialize an array with city names. 
// Copy 3 array elements from cities array to selectedCities 
// array. */
// var cityNames= ['Karachi', 'Lahore', 'Quetta', 'Faisalabad', 'Gilgit']
// var selectedCities= cityNames.slice(0,3)
// console.table(selectedCities)
// /* 12.  Write a program to create a single string from the 
// below mentioned array: 
// var arr = [“This ”, “ is ”, “ my ”, “ cat”]; 
// (Use array’s join method) */
// var arr = ["This ", "is ", "my ", "Cat."]
// var singleString = arr.join("")
// console.log(singleString);
// /* 13. Create a new array. Store values one by one in such a way 
// that you can access the values in the order in which they 
// were stored. (FIFO-First In First Out) */
// var devices=[`Keyboard`, `Mouse`, `Printer`, `Monitor`]
// for (var a =0; a <= devices.lenght; a++);
// var selectedDevices = devices.slice(a)
// console.table(selectedDevices)