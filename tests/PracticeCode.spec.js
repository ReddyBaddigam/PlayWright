import {expect, test} from '@playwright/test';

test('Vote', async ({page}) => {
   let age=17;
   if (age>=18){
      console.log("Eligible to vote");
   } else{
      console.log("Not eligible to vote");
   }
})

test('sorting array', async ({page}) => {
   let arr=[3,5,1,10,4];
   arr.sort((a,b) => a-b);
   console.log(arr);
   expect(arr).toEqual([1,3,4,5,10]);
})  

test('reverse string', async ({page}) => {
   let str="Hello World";
   let revStr=str.split("").reverse().join("");
   console.log(revStr);
   expect(revStr).toBe("dlroW olleH");
})

test('factorial of number', async ({page}) => {
   let num=5;
   let fact=1;
   for(let i=1;i<=num;i++){
      fact=fact*i;
   }
   console.log(fact);
   expect(fact).toBe(120);
})  
test('fibonacci series', async ({page}) => {
   let n=7;
   let fib=[0,1];   
    for(let i=2;i<n;i++){
        fib[i]=fib[i-1]+fib[i-2];
    }
   console.log(fib);
   expect(fib).toEqual([0,1,1,2,3,5,8]);
})  

test('check prime number', async ({page}) => {
    let num=29;
    let isPrime=true;
    for(let i=2;i<=num;i++){
        if(num%i===0){  
            isPrime=false;
            break;
        }
    }
    if(isPrime){
        console.log(num+" is a prime number");
        expect(isPrime).toBe(true);
    } else{
        console.log(num+" is not a prime number");

        expect(isPrime).toBe(false);
    }
})
test('check palindrome', async ({page}) => {
    let str="madam";
    let revStr=str.split("").reverse().join("");
    if(str===revStr){
        console.log(str+" is a palindrome");
        expect(str).toBe(revStr);
    } else{
        console.log(str+" is not a palindrome");
        expect(str).not.toBe(revStr);
    }
})
test('find largest number in array', async ({page}) => {
    let arr=[3,5,1,10,4];
    let largest=arr[0];
    for(let i=1;i<arr.length;i++){
        if(arr[i]>largest){
            largest=arr[i];
        }
    }
    console.log("Largest number is "+largest);
    expect(largest).toBe(10);
})  
test('find second largest number in array', async ({page}) => {
    let arr=[3,5,1,10,4];
    let largest=arr[0];
    let secondLargest=-Infinity;    
    for(let i=1;i<arr.length;i++){
        if(arr[i]>largest){
            secondLargest=largest;
            largest=arr[i];
        } else if(arr[i]>secondLargest && arr[i]!==largest){
            secondLargest=arr[i];
        }
    }
    console.log("Second largest number is "+secondLargest);
    expect(secondLargest).toBe(5);
})  
test('remove duplicates from array', async ({page}) => {
    let arr=[3,5,1,10,4,3,5,1];
    let uniqueArr=[...new Set(arr)];
    console.log(uniqueArr);
    expect(uniqueArr).toEqual([3,5,1,10,4]);
})
test('count vowels in string', async ({page}) => {
    let str="Hello World";
    let count=0;
    let vowels="aeiouAEIOU";    
    for(let char of str){
        if(vowels.includes(char)){
            count++;
        }
    }
    console.log("Number of vowels: "+count);
    expect(count).toBe(3);
})  
test('check anagram', async ({page}) => {
    let str1="listen";
    let str2="silent";
    let sortedStr1=str1.split("").sort().join("");
    let sortedStr2=str2.split("").sort().join("");
    if(sortedStr1===sortedStr2){
        console.log(str1+" and "+str2+" are anagrams");
        expect(sortedStr1).toBe(sortedStr2);
    } else{
        console.log(str1+" and "+str2+" are not anagrams");
        expect(sortedStr1).not.toBe(sortedStr2);
    }
})  
test('find missing number in array', async ({page}) => {
    let arr=[1,2,4,5,6];
    let n=6;
    let totalSum=(n*(n+1))/2;
    let arrSum=arr.reduce((a,b) => a+b,0);
    let missingNum=totalSum-arrSum;
    console.log("Missing number is "+missingNum);
    expect(missingNum).toBe(3);
})
test('find duplicate number in array', async ({page}) => {
    let arr=[3,5,1,10,4,3,5,1];
    let seen=new Set();
    let duplicates=new Set();       
    for(let num of arr){
        if(seen.has(num)){
            duplicates.add(num);
        } else{
            seen.add(num);
        }
    }
    console.log("Duplicate numbers are "+[...duplicates]);
    expect([...duplicates]).toEqual([3,5,1]);
})  
test('find common elements in two arrays', async ({page}) => {
    let arr1=[3,5,1,10,4];
    let arr2=[1,4,7,8,10];
    let commonElements=arr1.filter(value => arr2.includes(value));
    console.log("Common elements are "+commonElements);
    expect(commonElements).toEqual([1,4,10]);
})
test('find union of two arrays', async ({page}) => {
    let arr1=[3,5,1,10,4];
    let arr2=[1,4,7,8,10];
    let union=[...new Set([...arr1,...arr2])];
    console.log("Union of two arrays is "+union);
    expect(union).toEqual([3,5,1,10,4,7,8]);
})  
test('find intersection of two arrays', async ({page}) => {
    let arr1=[3,5,1,10,4];
    let arr2=[1,4,7,8,10];
    let intersection=arr1.filter(value => arr2.includes(value));
    console.log("Intersection of two arrays is "+intersection);
    expect(intersection).toEqual([1,4,10]);
})  
test('find difference of two arrays', async ({page}) => {
    let arr1=[3,5,1,10,4];
    let arr2=[1,4,7,8,10];  
    let difference=arr1.filter(value => !arr2.includes(value));
    console.log("Difference of two arrays is "+difference);
    expect(difference).toEqual([3,5]);
})  
test('check if string is palindrome', async ({page}) => {
    let str="racecar";
    let revStr=str.split("").reverse().join("");    
    if(str===revStr){
        console.log(str+" is a palindrome");
        expect(str).toBe(revStr);
    } else{
        console.log(str+" is not a palindrome");
        expect(str).not.toBe(revStr);
    }   
})
test('find length of string without using length property', async ({page}) => {
    let str="Hello World";
    let count=0;
    for(let char of str){
        count++;
    }
    console.log("Length of string is "+count);
    expect(count).toBe(11);
})  
test('convert string to title case', async ({page}) => {
    let str="hello world from playwright";
    let titleCase=str.split(" ").map(word => word.charAt(0).toUpperCase()+word.slice(1).toLowerCase()).join(" ");
    console.log(titleCase);
    expect(titleCase).toBe("Hello World From Playwright");
})  
test('find sum of digits in a number', async ({page}) => {
    let num=12345;
    let sum=0;
    while(num>0){
        sum+=num%10;
        num=Math.floor(num/10);
    }
    console.log("Sum of digits is "+sum);
    expect(sum).toBe(15);
})
test('check if number is Armstrong', async ({page}) => {
    let num=153;
    let sum=0;  
    let temp=num;  
    let digits=num.toString().length;
    while(temp>0){
        let digit=temp%10;
        sum+=Math.pow(digit,digits);
        temp=Math.floor(temp/10);
    }
    if(sum===num){
        console.log(num+" is an Armstrong number");
        expect(sum).toBe(num);
    } else{
        console.log(num+" is not an Armstrong number");
        expect(sum).not.toBe(num);
    }
})  
test('find GCD of two numbers', async ({page}) => {
    let a=56;   
    let b=98;
    while(b){
        let temp=b; 
        b=a%b;
        a=temp;
    }
    console.log("GCD is "+a);
    expect(a).toBe(14);
})  
test('find LCM of two numbers', async ({page}) => {
    let a=4;    
    let b=5;
    let gcd;    
    let x=a;    
    let y=b;    
    while(b){
        let temp=b; 
        b=a%b;
        a=temp;
    }
    gcd=a;
    let lcm=(x*y)/gcd;
    console.log("LCM is "+lcm);
    expect(lcm).toBe(20);
})  
test('check if number is perfect', async ({page}) => {
    let num=28;
    let sum=0;    
    for(let i=1;i<=num/2;i++){
        if(num%i===0){
            sum+=i;
        }   
    }
    if(sum===num){
        console.log(num+" is a perfect number");
        expect(sum).toBe(num);
    } else{
        console.log(num+" is not a perfect number");
        expect(sum).not.toBe(num);
    }
})  
test('find all prime numbers in an array', async ({page}) => {
    let arr=[3,5,1,10,4,7,11,13,16];
    let primes=[];    
    for(let num of arr){
        let isPrime=true;
        if(num<2) isPrime=false;
        for(let i=2;i<=Math.sqrt(num);i++){
            if(num%i===0){
                isPrime=false;
                break;
            }
        }
        if(isPrime){
            primes.push(num);
        }   
    }
    console.log("Prime numbers are "+primes);
    expect(primes).toEqual([3,5,7,11,13]);
})  
test('find all even numbers in an array', async ({page}) => {
    let arr=[3,5,1,10,4,7,11,13,16];
    let evens=arr.filter(num => num%2===0);
    console.log("Even numbers are "+evens);
    expect(evens).toEqual([10,4,16]);
})
test('find all odd numbers in an array', async ({page}) => {
    let arr=[3,5,1,10,4,7,11,13,16];
    let odds=arr.filter(num => num%2!==0);
    console.log("Odd numbers are "+odds);
    expect(odds).toEqual([3,5,1,7,11,13]);
})  
test('find sum of all numbers in an array', async ({page}) => {
    let arr=[3,5,1,10,4];
    let sum=arr.reduce((a,b) => a+b,0);
    console.log("Sum of all numbers is "+sum);
    expect(sum).toBe(23);
})
test('find average of all numbers in an array', async ({page}) => {
    let arr=[3,5,1,10,4];
    let sum=arr.reduce((a,b) => a+b,0);
    let avg=sum/arr.length;
    console.log("Average of all numbers is "+avg);
    expect(avg).toBe(4.6);
})  
test('find maximum and minimum in an array', async ({page}) => {
    let arr=[3,5,1,10,4];
    let max=Math.max(...arr);
    let min=Math.min(...arr);
    console.log("Maximum is "+max+" and Minimum is "+min);
    expect(max).toBe(10);
    expect(min).toBe(1);
})  
test('check if string is substring of another string', async ({page}) => {
    let str1="Hello World from Playwright";
    let str2="World";
    if(str1.includes(str2)){
        console.log(str2+" is a substring of "+str1);
        expect(str1).toContain(str2);
    } else{
        console.log(str2+" is not a substring of "+str1);
        expect(str1).not.toContain(str2);
    }
})  
test('find frequency of each character in a string', async ({page}) => {
    let str="hello world";
    let freq={};    
    for(let char of str){
        if(char!==" "){ 
            freq[char]=(freq[char]||0)+1;
        }
    }
    console.log(freq);
    expect(freq).toEqual({h:1,e:1,l:3,o:2,w:1,r:1,d:1});
})  
test('find first non-repeating character in a string', async ({page}) => {
    let str="swiss";    
    let freq={};    
    for(let char of str){
        freq[char]=(freq[char]||0)+1;
    }   
    let firstNonRepeatingChar=null;
    for(let char of str){
        if(freq[char]===1){
            firstNonRepeatingChar=char;
            break;
        }   
    }
    console.log("First non-repeating character is "+firstNonRepeatingChar);
    expect(firstNonRepeatingChar).toBe("w");
})  
test('find first repeating character in a string', async ({page}) => {
    let str="swiss";    
    let seen=new Set();    
    let firstRepeatingChar=null;
    for(let char of str){
        if(seen.has(char)){
            firstRepeatingChar=char;
            break;
        } else{
            seen.add(char);
        }
    }
    console.log("First repeating character is "+firstRepeatingChar);
    expect(firstRepeatingChar).toBe("s");
})  
test('find largest and smallest word in a string', async ({page}) => {
    let str="Hello world from Playwright";
    let words=str.split(" ");
    let largest=words[0];
    let smallest=words[0];  
    for(let word of words){
        if(word.length>largest.length){
            largest=word;
        }
        if(word.length<smallest.length){
            smallest=word;
        }   
    }
    console.log("Largest word is "+largest+" and Smallest word is "+smallest);
    expect(largest).toBe("Playwright");
    expect(smallest).toBe("from");
})
test('find second smallest number in an array', async ({page}) => {
    let arr=[3,5,1,10,4];
    let smallest=Infinity;
    let secondSmallest=Infinity;    
    for(let num of arr){
        if(num<smallest){
            secondSmallest=smallest;
            smallest=num;
        } else if(num<secondSmallest && num!==smallest){
            secondSmallest=num;
        }
    }
    console.log("Second smallest number is "+secondSmallest);
    expect(secondSmallest).toBe(3);
})  
test('find missing elements in array', async ({page}) => {
    let arr=[1,2,4,6,3,7,8];    
    let n=8;
    let missingElements=[];    
    let numSet=new Set(arr);    
    for(let i=1;i<=n;i++){
        if(!numSet.has(i)){
            missingElements.push(i);
        }       
    }
    console.log("Missing elements are "+missingElements);
    expect(missingElements).toEqual([5]);
})  
test('find pairs in array with given sum', async ({page}) => {
    let arr=[3,5,1,10,4,7,11,13,16];    
    let targetSum=10;
    let pairs=[];    
    let numSet=new Set();   
    for(let num of arr){
        let complement=targetSum-num;
        if(numSet.has(complement)){
            pairs.push([complement,num]);
        }   
        numSet.add(num);
    }
    console.log("Pairs with sum "+targetSum+" are "+JSON.stringify(pairs));
    expect(pairs).toEqual([[5,5],[3,7]]);
}
)  
test('find all substrings of a string', async ({page}) => {
    let str="abc";
    let substrings=[];    
    for(let i=0;i<str.length;i++){
        for(let j=i+1;j<=str.length;j++){
            substrings.push(str.slice(i,j));
        }
    }   
    console.log("All substrings are "+substrings);
    expect(substrings).toEqual(["a","ab","abc","b","bc","c"]);
})  
test('find all permutations of a string', async ({page}) => {
    let str="abc";
    let permutations=[];    
    function permute(arr,l,r){
        if(l===r){
            permutations.push(arr.join(""));
        } else{
            for(let i=l;i<=r;i++){
                [arr[l],arr[i]]=[arr[i],arr[l]];
                permute(arr,l+1,r);
                [arr[l],arr[i]]=[arr[i],arr[l]];
            }   
        }
    }
    permute(str.split(""),0,str.length-1);
    console.log("All permutations are "+permutations);
    expect(permutations).toEqual(["abc","acb","bac","bca","cab","cba"]);
}
)