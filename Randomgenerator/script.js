const a=document.getElementById('result');
const b=document.getElementById('hi');
const randgen=()=>{
    const random=Math.floor(Math.random()*100+1);
   a.textContent=random;
};
b.onclick=randgen;