var mscore=0;
var pcs=0;

console.log(document.getElementById("oim").src)
console.log(document.getElementById("mim").src)



function openss(){
    document.getElementById("ovee").style.display="none";
    document.getElementById("main").style.display="block";
}


if(!(document.getElementById("mim").src.includes("qn.png")) && !(document.getElementById("mim1").src.includes("qn.png"))){
   document.getElementById("all").style.display="none" 
}

function rock(){
    const ran=(Math.floor((Math.random()*3)+1));
    console.log(ran);

    if(!(document.getElementById("mim").src.includes("qn.png")) && !(document.getElementById("mim1").src.includes("qn.png"))){
    document.getElementById("all").style.display="none" 
    document.getElementById("change").innerHTML="Minus One!<br><br>Choose a option from your choice (P2)"
    }   

    if(ran==1 && document.getElementById("oim").src.includes("qn.png")){
        document.getElementById("oim").src="assets/rock.png";
        document.getElementById("mim").src="assets/rock.png";
    }
    else if(ran==1 && !(document.getElementById("oim").src.includes("qn.png"))){
        document.getElementById("oim1").src="assets/rock.png";
        document.getElementById("mim1").src="assets/rock.png";
    }
    else if(ran==2 && document.getElementById("oim").src.includes("qn.png")){
        document.getElementById("oim").src="assets/paper.png";
        document.getElementById("mim").src="assets/rock.png";
    }
    else if(ran==2 && !(document.getElementById("oim").src.includes("qn.png"))){
        document.getElementById("oim1").src="assets/paper.png";
        document.getElementById("mim1").src="assets/rock.png";
    }
    else if(ran==3 && document.getElementById("oim").src.includes("qn.png")){
        document.getElementById("oim").src="assets/scissors.png";
        document.getElementById("mim").src="assets/rock.png";
    }
    else{
        document.getElementById("oim1").src="assets/scissors.png";
        document.getElementById("mim1").src="assets/rock.png";
    }
}


function pap(){
    const ran=(Math.floor((Math.random()*3)+1));
    console.log(ran);

    if(!(document.getElementById("mim").src.includes("qn.png")) && !(document.getElementById("mim1").src.includes("qn.png"))){
    document.getElementById("all").style.display="none" 
    document.getElementById("change").innerHTML="Minus One!<br><br>Choose a option from your choice (P2)"
    }   

    if(ran==1 && document.getElementById("oim").src.includes("qn.png")){
        document.getElementById("oim").src="assets/rock.png";
        document.getElementById("mim").src="assets/paper.png";
    }
    else if(ran==1 && !(document.getElementById("oim").src.includes("qn.png"))){
        document.getElementById("oim1").src="assets/rock.png";
        document.getElementById("mim1").src="assets/paper.png";
    }
    else if(ran==2 && document.getElementById("oim").src.includes("qn.png")){
        document.getElementById("oim").src="assets/paper.png";
        document.getElementById("mim").src="assets/paper.png";
    }
    else if(ran==2 && !(document.getElementById("oim").src.includes("qn.png"))){
        document.getElementById("oim1").src="assets/paper.png";
        document.getElementById("mim1").src="assets/paper.png";
    }
    else if(ran==3 && document.getElementById("oim").src.includes("qn.png")){
        document.getElementById("oim").src="assets/scissors.png";
        document.getElementById("mim").src="assets/paper.png";
    }
    else{
        document.getElementById("oim1").src="assets/scissors.png";
        document.getElementById("mim1").src="assets/paper.png";
    }
}


function scc(){
    const ran=(Math.floor((Math.random()*3)+1));
    console.log(ran);

    if(!(document.getElementById("mim").src.includes("qn.png")) && !(document.getElementById("mim1").src.includes("qn.png"))){
    document.getElementById("all").style.display="none" 
    document.getElementById("change").innerHTML="Minus One!<br><br>Choose a option from your choice (P2)"
    }   

    if(ran==1 && document.getElementById("oim").src.includes("qn.png")){
        document.getElementById("oim").src="assets/rock.png";
        document.getElementById("mim").src="assets/scissors.png";
    }
    else if(ran==1 && !(document.getElementById("oim").src.includes("qn.png"))){
        document.getElementById("oim1").src="assets/rock.png";
        document.getElementById("mim1").src="assets/scissors.png";
    }
    else if(ran==2 && document.getElementById("oim").src.includes("qn.png")){
        document.getElementById("oim").src="assets/paper.png";
        document.getElementById("mim").src="assets/scissors.png";
    }
    else if(ran==2 && !(document.getElementById("oim").src.includes("qn.png"))){
        document.getElementById("oim1").src="assets/paper.png";
        document.getElementById("mim1").src="assets/scissors.png";
    }
    else if(ran==3 && document.getElementById("oim").src.includes("qn.png")){
        document.getElementById("oim").src="assets/scissors.png";
        document.getElementById("mim").src="assets/scissors.png";
    }
    else{
        document.getElementById("oim1").src="assets/scissors.png";
        document.getElementById("mim1").src="assets/scissors.png";
    }
}

function mm(){
document.getElementById("mim1").style.display="none";
const ran=(Math.floor((Math.random()*2)+1));
console.log(ran);
if(ran==1){
    document.getElementById("oim").style.display="none"
    document.getElementById("oim").src="assets/qn.png"
}
else if(ran==2){
    document.getElementById("oim1").style.display="none"
    document.getElementById("oim1").src="assets/qn.png"
}

if (document.getElementById("oim").src.includes("qn.png")==true){
    console.log(document.getElementById("oim1").src)
    if(document.getElementById("oim1").src.includes("rock.png") && document.getElementById("mim").src.includes("rock.png")){
        console.log("Tie")
        mscore+=1;
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
        
    }
    else if(document.getElementById("oim1").src.includes("rock.png") && document.getElementById("mim").src.includes("paper.png")){
        console.log("User wins")
        mscore+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim1").src.includes("rock.png") && document.getElementById("mim")=="scissors.png"){
        console.log("PC wins")
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }

    if(document.getElementById("oim1").src.includes("paper.png)" && document.getElementById("mim").src.includes("rock.png"))){
        console.log("Pc wins")
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim1").src.includes("paper.png") && document.getElementById("mim").src.includes("paper.png")){
        console.log("Tie")
        pcs+=1;
        mscore+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim1").src.includes("paper.png") && document.getElementById("mim").src.includes("scissors.png")){
        console.log("User wins")
        mscore+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }

    if(document.getElementById("oim1").src.includes("scissors.png") && document.getElementById("mim").src.includes("rock.png")){
        console.log("User wins")
        mscore+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim1").src.includes("scissors.png") && document.getElementById("mim").src.includes("paper.png")){
        console.log("Pc wins")
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim1").src.includes("scissors.png") && document.getElementById("mim").src.includes("scissors.png")){
        console.log("Tie")
        pcs+=1;
        mscore+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    setTimeout(refe(),2000);
    
    if(mscore==5){
        document.getElementById("winner").textContent="You Win !!"
        document.getElementById("overlay").style.display="block"
        document.getElementById("w").play();
    }
    else if(pcs==5){
        document.getElementById("winner").textContent="PC Wins !!"
        document.getElementById("overlay").style.display="block"
        document.getElementById("l").play();
    }
    else{
    }
}

else if(document.getElementById("oim1").src.includes("qn.png")==true) {
    console.log(document.getElementById("oim").src)
    if(document.getElementById("oim").src.includes("rock.png") && document.getElementById("mim").src.includes("rock.png")){
        console.log("Tie")
        mscore+=1;
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim").src.includes("rock.png") && document.getElementById("mim").src.includes("paper.png")){
        console.log("User wins")
        mscore+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim").src.includes("rock.png") && document.getElementById("mim").src.includes("scissors.png")){
        console.log("PC wins")
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }

    if(document.getElementById("oim").src.includes("paper.png") && document.getElementById("mim").src.includes("rock.png")){
        console.log("Pc wins")
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim").src.includes("paper.png") && document.getElementById("mim").src.includes("paper.png")){
        console.log("Tie")
        mscore+=1;
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim").src.includes("paper.png") && document.getElementById("mim").src.includes("scissors.png")){
        console.log("User wins")
        mscore+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }

    if(document.getElementById("oim").src.includes("scissors.png") && document.getElementById("mim").src.includes("rock.png")){
        console.log("User wins")
        mscore+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim").src.includes("scissors.png") && document.getElementById("mim").src.includes("paper.png")){
        console.log("Pc wins")
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim").src.includes("scissors.png") && document.getElementById("mim").src.includes("scissors.png")){
        console.log("Tie")
        mscore+=1;
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    setTimeout(refe(),2000);
    
    if(mscore==5){
        document.getElementById("winner").textContent="You Win !!"
        document.getElementById("overlay").style.display="block"
        document.getElementById("w").play();
    }
    else if(pcs==5){
        document.getElementById("winner").textContent="PC Wins !!"
        document.getElementById("overlay").style.display="block"
        document.getElementById("l").play();
    }
    else{
    }
}

}

function mm1(){
document.getElementById("mim").style.display="none"; 
const ran=(Math.floor((Math.random()*2)+1));
console.log(ran);
if(ran==1){
    document.getElementById("oim").style.display="none"
    document.getElementById("oim").src="assets/qn.png"
}
else if(ran==2){
    document.getElementById("oim1").style.display="none"
    document.getElementById("oim1").src="assets/qn.png"
}


if (document.getElementById("oim").src.includes("qn.png")==true){
    console.log(document.getElementById("oim1").src)
    if(document.getElementById("oim1").src.includes("rock.png") && document.getElementById("mim1").src.includes("rock.png")){
        console.log("Tie")
        mscore+=1;
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim1").src.includes("rock.png") && document.getElementById("mim1").src.includes("paper.png")){
        console.log("User wins")
        mscore+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim1").src.includes("rock.png") && document.getElementById("mim1")=="scissors.png"){
        console.log("PC wins")
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }

    if(document.getElementById("oim1").src.includes("paper.png)" && document.getElementById("mim1").src.includes("rock.png"))){
        console.log("Pc wins")
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim1").src.includes("paper.png") && document.getElementById("mim1").src.includes("paper.png")){
        console.log("Tie")
        pcs+=1;
        mscore+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim1").src.includes("paper.png") && document.getElementById("mim1").src.includes("scissors.png")){
        console.log("User wins")
        mscore+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }

    if(document.getElementById("oim1").src.includes("scissors.png") && document.getElementById("mim1").src.includes("rock.png")){
        console.log("User wins")
        mscore+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim1").src.includes("scissors.png") && document.getElementById("mim1").src.includes("paper.png")){
        console.log("Pc wins")
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim1").src.includes("scissors.png") && document.getElementById("mim1").src.includes("scissors.png")){
        console.log("Tie")
        pcs+=1;
        mscore+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    setTimeout(refe(),2000);
    
    if(mscore==5){
        document.getElementById("winner").textContent="You Win !!"
        document.getElementById("overlay").style.display="block"
        document.getElementById("w").play();
    }
    else if(pcs==5){
        document.getElementById("winner").textContent="PC Wins !!"
        document.getElementById("overlay").style.display="block"
        document.getElementById("l").play();
    }
    else{
    }
}

else if(document.getElementById("oim1").src.includes("qn.png")==true) {
    console.log(document.getElementById("oim").src)
    if(document.getElementById("oim").src.includes("rock.png") && document.getElementById("mim1").src.includes("rock.png")){
        console.log("Tie")
        mscore+=1;
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim").src.includes("rock.png") && document.getElementById("mim1").src.includes("paper.png")){
        console.log("User wins")
        mscore+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim").src.includes("rock.png") && document.getElementById("mim1").src.includes("scissors.png")){
        console.log("PC wins")
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }

    if(document.getElementById("oim").src.includes("paper.png") && document.getElementById("mim1").src.includes("rock.png")){
        console.log("Pc wins")
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim").src.includes("paper.png") && document.getElementById("mim1").src.includes("paper.png")){
        console.log("Tie")
        mscore+=1;
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim").src.includes("paper.png") && document.getElementById("mim1").src.includes("scissors.png")){
        console.log("User wins")
        mscore+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }

    if(document.getElementById("oim").src.includes("scissors.png") && document.getElementById("mim1").src.includes("rock.png")){
        console.log("User wins")
        mscore+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim").src.includes("scissors.png") && document.getElementById("mim1").src.includes("paper.png")){
        console.log("Pc wins")
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    else if(document.getElementById("oim").src.includes("scissors.png") && document.getElementById("mim1").src.includes("scissors.png")){
        console.log("Tie")
        mscore+=1;
        pcs+=1;
        document.getElementById("ops").textContent=pcs;
        document.getElementById("mps").textContent=mscore;
    }
    setTimeout(refe(),2000);

    
    if(mscore==5){
        document.getElementById("winner").textContent="You Win !!"
        document.getElementById("overlay").style.display="block"
        document.getElementById("w").play();
    }
    else if(pcs==5){
        document.getElementById("winner").textContent="PC Wins !!"
        document.getElementById("overlay").style.display="block"
        document.getElementById("l").play();
    }
    else{
    }
}

}

function refe(){
    document.getElementById("all").style.display="block"
    document.getElementById("change").innerHTML="Options"
    document.getElementById("oim").src="assets/qn.png"
    document.getElementById("oim1").src="assets/qn.png"
    document.getElementById("mim").src="assets/qn.png"
    document.getElementById("mim1").src="assets/qn.png"

    document.getElementById("mim1").style.display="inline"
    document.getElementById("mim").style.display="inline"
    document.getElementById("oim").style.display="inline"
    document.getElementById("oim1").style.display="inline"
}


function fn(){
    document.getElementById("overlay").style.display="none";
    mscore=0;
    pcs=0;
    document.getElementById("ops").textContent=pcs;
    document.getElementById("mps").textContent=mscore;
    document.getElementById("oim").src="assets/qn.png";
    document.getElementById("mim").src="assets/qn.png";
    document.getElementById("oim1").src="assets/qn.png";
    document.getElementById("mim1").src="assets/qn.png";
}
