function longestValidParentheses(string){

  let stack = [-1]; // inital base index []
  let maximum = 0; // currenlty maximum is set to 0


  for(let i = 0; i < string.length; i++){ // used forloop to iterate each string value to its length
    if(string[i]==="("){   // if string value is equals to "(" this bracket
      stack.push(i);   // then push it to the stack 
    }else{
      stack.pop();     // else pop mean remove the unmatched brackets
    }if(stack.length===0){  // if stack is empty then push it to the stack memory
      stack.push(i)
    }else{
      maximum = Math.max(maximum,i-stack[stack.length-1]); // using Math.max method to calculate longest valid substring parenthesis value 
    }
  }
  return maximum;  // return value maximum in the console.log

}

console.log(longestValidParentheses("(()"))  // calling out the function and passing the parenthesis strings