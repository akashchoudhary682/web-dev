let div=document.createElement("div");
let h1=document.createElement("h1");
let h2=document.createElement("h1");

function clock(){
    let time=new Date();
    // console.log(time);
    let hrs=time.getHours();
    let min=time.getMinutes();
    let sec=time.getSeconds();
    // string inter position
    console.log(`${hrs}:${min}:${sec}`); 
    h1.innerHTML=`${hrs}:${min}:${sec}`
    h2.innerHTML=`${hrs}:${min}:${sec}`
}
 div.appendChild(h1);
 div.appendChild(h2);
 document.body.appendChild(div);
clock();
setInterval(clock,1000);




