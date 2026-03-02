// var btn = document.querySelector("button");
// var p = document.querySelector("p");

// btn.addEventListener("click" ,function(){
//     p.innerHTML ="hey aajya how are you";
// })

// var img1 = document.querySelector("#img1");
// var img2 = document.querySelector("#img2");

// document.querySelector("button").addEventListener("click" , function(){
//     var src1 = img1.src;
//     var src2 = img2.src;
//     img1.src = src2;
//     img2.src = src1; 
// })

// var form = document.querySelector("form");

// var inp1 = document.querySelector("#inp1");
// var inp2 = document.querySelector("#inp2");
// var h4 = document.querySelector("h4");

//  form.addEventListener("click" ,function(event){
//     event.preventDefault();
//     if(inp1.value==='' || inp2.value === ''){
//   h4.textContent="some field are missing";
//   h4.style.color="red";

//     }else{
//         h4.textContent="";
//         h4.style.color='black';
//     }
//     console.log(inp1.value ,inp2.value);
//  })

// var add = document.querySelector("#add");
// var remove = document.querySelector("#remove");
// var inp = document.querySelector("input");
// var ul = document.querySelector('ul');
// var li ;

// add.addEventListener("click" ,function(){
//     if(inp.value.trim === ''){

//     }else{
//         li = document.createElement('li');
//         li.textContent =inp.value;
//         ul.appendChild(li);
//         inp.value = " ";
//     }


// })

// remove.addEventListener("click" ,function(){
//     ul.removeChild(li);


// })
// var count =0;
// var btn = document.querySelector("button");
//  var h1 =document.querySelector("h1");
//  var stop = document.querySelector("#btn");
// var interval;
// btn.addEventListener("click" ,function(){
//  var count =0;
//    interval = setInterval(function(){
//   h1.textContent = count;
//   count++;
// } ,1000);


// })

// stop.addEventListener("click" ,function(){
//     clearInterval(interval);
// })




// var home = document.querySelector(".home");
// var about = document.querySelector(".about");
// var contact = document.querySelector(".contact");



// var hometext = document.querySelector("#home");
// var abouttext = document.querySelector("#about");
// var contenttext = document.querySelector("#con");



// hometext.style.display = "block";
// hometext.style.width = "50%";

// home.addEventListener("click" ,function(){
//      saaretexthato()
//     hometext.style.display ="block";
//     hometext.style.width ="50%";
// })

// about.addEventListener("click" ,function(){
//      saaretexthato()
//     abouttext.style.display ="block";
//     abouttext.style.width ="50%";
// })
 
 


// contact.addEventListener("click" ,function(){
//      saaretexthato()
//     contenttext.style.display ="block";
//     contenttext.style.width ="50%";
// })
 

// function saaretexthato(){
//     document.querySelectorAll("h3").forEach(function(h3){
//        h3.style.display = "none";  
//     })
// }


// var prg = document.querySelector('#progress');
// var count =0;

// var setin = setInterval(function(){
//     if(count === 100){
//        clearInterval(setin);
//     }
//     count++;
//     prg.style.width = count+'%';
    
// } ,100);

// var data = [

//  {name : "ajay" ,src:"bhai.jpg"},
//  {name : "yogesh" ,src:"me.jpg"},

//  {name : "a" ,src:"bhai.jpg"},

//  {name : "yy" ,src:"me.jpg"},



// ]
// var input =document.querySelector("input");
// var pers ="";





// input.addEventListener("input" ,function(){
//     console.log(input.value);
//    var matching =  data.filter(function(e){
//         return e.name.startsWith(input.value)
//     })

//     var newsusers = " ";
//     matching.forEach(function(elem){
//      newsusers +=` <div class="person">
//         <div class="img">
//             <img src="bhai.JPG">
//         </div>
//         <h4>${elem.name}</h4>
//       </div>`;
// })
// document.querySelector(".people").innerHTML = newsusers;

// })

var textarea =document.querySelector("textarea");
var counter = document.querySelector("#counter");
textarea.addEventListener("input" ,function(){
         counter.textContent = textarea.value.length;
})