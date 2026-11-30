let container=document.querySelector(".container");
let inp=document.getElementById("taskInput");
let btn=document.getElementById("addTaskBtn");
let ul=document.getElementById("taskList");

btn.addEventListener("click",function(){
    let text=inp.value;
    inp.value="";
    let li=document.createElement("li");
    li.innerText=text;
    ul.appendChild(li);
    let del=document.createElement("button");
    del.innerText="Delete";
    del.classList.add("delBtn");
    li.appendChild(del);
   
    
});



let delBtn=document.getElementsByClassName("delBtn");
for(btns of delBtn){
    btns.addEventListener("click",function(e){
        console.log(e);

        e.parentElement.remove();
    });}




    #define BLYNK_TEMPLATE_ID "TMPL3801q3mVX"
#define BLYNK_TEMPLATE_NAME "Water Level"
#define BLYNK_AUTH_TOKEN "Pj1BH93IjEL7WUlcQ_5VvhzAN8Lpe-P3"



https://dl.espressif.com/dl/package_esp32_index.json