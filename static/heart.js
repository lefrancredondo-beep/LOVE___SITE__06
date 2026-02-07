const canvas = document.getElementById("hearts");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let hearts = [];

for(let i=0;i<60;i++){
    hearts.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        size:20+Math.random()*20,
        speed:1+Math.random()*2
    });
}

function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    hearts.forEach(h=>{
        ctx.font=h.size+"px Arial";
        ctx.fillText("❤️",h.x,h.y);

        h.y+=h.speed;

        if(h.y>canvas.height){
            h.y=-10;
            h.x=Math.random()*canvas.width;
        }
    });

    requestAnimationFrame(draw);
}

draw();
