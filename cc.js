const btn=document.querySelector(".btn");
const color=document.querySelector(".color");

btn.addEventListener("click",()=>
{
    const rc="#"+Math.floor(Math.random()*16777215).toString(16);

    document.body.style.backgroundColor=rc;
    color.innerText=rc;
})