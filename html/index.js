let div=document.createElement("div");
let h1=document.createElement("h1");

function clock(){
    let time=new Date();
    // console.log(time);
    let hrs=time.getHours();
    let min=time.getMinutes();
    let sec=time.getSeconds();
    // string inter position
    console.log('${hrs}:${min}:${sec}');
    h1.innerHTML='${hrs}:${min}:${sec}';
    div.appendChild(h1);
    document.body.appendChild(div);
    


}
clock();