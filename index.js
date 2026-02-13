const noo=document.getElementById('no')
let ros=false;
let c=0;
function move(){
    noo.style.marginTop='20px';

    if(!ros){
        noo.style.transform="translateX(80px)";
        ros=true;
        c++
    }
    else{
        noo.style.transform="translateX(0px)"
        ros=false;

        if(c==1){
            noo.style.transform="translateY(80px)"
        }
        if(c==2){
            noo.style.transform="translateY(-50px)"
        }
        if(c==3){
            noo.style.transform="translateY(50px)"
        }
         if(c==4){
            noo.style.transform="translateX(-200px)"
        }
         if(c==5){
            noo.style.transform="translateX(110px)"
        }
         if(c==6){
            noo.style.transform="translateY(-50px)"
        }
         if(c==7){
            noo.style.transform="translateX(-200px)"
        }
    }

}
const yess=document.getElementById('container1');
const con2=document.getElementById('container2');
function yes(){
   yess.style.display='none';
   con2.style.display='inline-block';
}