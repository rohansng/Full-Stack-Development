// Typing Effect

const text=[
"Full Stack Developer",
"AI Enthusiast",
"Electronics Engineer",
"Future Entrepreneur"
];

let count=0;

let index=0;

let current="";

let letter="";

(function type(){

if(count===text.length){

count=0;

}

current=text[count];

letter=current.slice(0,++index);

document.getElementById("typing").textContent=letter;

if(letter.length===current.length){

count++;

index=0;

setTimeout(type,1200);

}else{

setTimeout(type,100);

}

})();


// Scroll Progress

window.onscroll=function(){

let winScroll=document.body.scrollTop||

document.documentElement.scrollTop;

let height=document.documentElement.scrollHeight-document.documentElement.clientHeight;

let scrolled=(winScroll/height)*100;

document.getElementById("progress").style.width=scrolled+"%";

};