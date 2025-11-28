const div = document.createElement("div");
div.innerHTML = "Dial *342# or *226# to access our plans";
div.className = "div";

const dial = document.createElement("input");
dial.id = "ussd";
dial.type = "text";
dial.placeholder = "ENTER USSD CODE...";
const btn = document.createElement("button");
btn.textContent = "SEND";
btn.id = "dial";
btn.type = "button";
const result = document.createElement("p");
result.id = "results";

const plans = document.createElement("div");
plans.className = "plans";
const input = document.createElement("input");
input.placeholder = "ENTER USSD CODE...";
input.type = "number";
input.id = "input";
const button = document.createElement("button");
button.textContent = "CLICK";
button.id = "submit";

const options=document.createElement('div');
options.innerHTML =
  "<p>1.)TYPE ONE(1) FOR DAILY PLANS</p> <p>2.)TYPE TWO(2)FOR WEEKLY PLANS</p><p>3.)TYPE THREE(3) FOR MONTHLY PLANS</p><p>4.) TYPE FOUR(4) TO GO BACK</p>";

  options.className="options";

const message = document.createElement("p");
message.id = "message";

const dayPlan = document.createElement("div");
dayPlan.className="dayPlan";



  const dayOpt=document.createElement('div');
  
dayOpt.innerHTML =
  "<p>1.)N75=75MB</p><p>2.)N100=110MB</p> <p>3.)N200=230MB</p><p>4.)N350=500MB</p><p>5.)N500=1GB</p><p>6.)N750=2.5GB</p><p>.7)GO BACK</p>";
  dayOpt.className="dayOpt";
const dayH2=document.createElement('h2');
dayH2.innerHTML='TYPE FROM 1-7 TO SELECT';


const dayInput=document.createElement('input');
dayInput.placeholder="SELECT FROM 1-6";
dayInput.type='number';
dayInput.id='dayInput';


const dayBtn=document.createElement('button');
dayBtn.innerHTML="SELECT";
dayBtn.id="dayBtn";
dayBtn.type="button";

const dayMgs=document.createElement('p');
dayMgs.id="dayMgs";


const weekPlan = document.createElement("div");
weekPlan.className='weekPlan';

const weekH2=document.createElement('h2');
const weekOpt=document.createElement('div');
weekOpt.innerHTML='<p>1.)N750 = 1.2GB + 1hr</p><p>2.)N500 = 500MB</p><p>.3)N800 =1GB</p><p>.4)N1000 = 1.5GB</p><p>.5)N1500 = 3.5GB</p><p>.6)N2500 = 6GB</p><p>7.)N3500 = 11GB </p><p>.8) N5000 = 20GB</p><p>9.)GO BACK</p>';
weekOpt.className='weekOpt';
weekH2.innerHTML="TYPE FROM 1-9 TO SELECT";
const weekInput=document.createElement('input');
weekInput.placeholder="SELECT FROM 1-9";
weekInput.id='weekInput';
const weekBtn=document.createElement('button');
weekBtn.innerHTML='SELECT';
weekBtn.id='weekBtn';
weekBtn.type='button';
const weekMgs=document.createElement('p');
weekMgs.id='weekMgs';
const monthlyPlan = document.createElement("div");

const plansTWo = document.createElement("div");
plansTWo.className = "plansTwo";

const css = `

*{
margin:0;
padding:0;
box-sizing:border-box;
}





body{
display:flex;
align-items: center;
justify-content: center;
height:100vh;
width:100%;
background:#cacada;
}

.div{
background:#fff;
display:flex;
 flex-direction:column;
align-items:center;
justify-content:center;
border-radius:10px;
gap:2rem;
width:80vh;
height:50vh;
}

input{
background:#cacaca;
border-radius:10px;
border:none;
text-align:center;
}

#ussd::placeholder{
text-align:center;
}

.plans{
background:#fff;
display:flex;
align-items:center;
flex-direction:column;
justify-content:center;
border-radius:10px;
gap:2rem;
width:80vh;
height:80vh;
}

.options{
width:50vh;
height:20vh;
}


.plansTwo{
background:blue;
display:flex;
 flex-direction:column;
align-items:center;
justify-content:center;
border-radius:10px;
gap:2rem;


}

#input::placeholder{
text-align:center;
}

p{
text-align:center;
}




input{
width:50%;
height:5vh;
}

#dial{
background:#000;
width:10vh;
height:5vh;
color:#fff;
border:none;
border-radius:10px;


}


#submit{
background:#000;
width:10vh;
height:5vh;
color:#fff;
border:none;
border-radius:10px;
}

.dayPlan{
background:#fff;
display:flex;
align-items:center;
flex-direction:column;
justify-content:center;
border-radius:10px;
gap:2rem;
width:80vh;
height:80vh;
}

.dayOpt{
width:50vh;
height:20vh;
}

.weekPlan{
background:#fff;
display:flex;
align-items:center;
flex-direction:column;
justify-content:center;
border-radius:10px;
gap:2rem;
width:80vh;
height:80vh;
}

.weekOpt{
width:50vh;
height:20vh;
}

#weekBtn{
background:#000;
width:10vh;
height:5vh;
color:#fff;
border:none;
border-radius:10px;
}




`;

const styleEl = document.createElement("style");
styleEl.textContent = css;

document.body.appendChild(div);
document.head.appendChild(styleEl);
div.appendChild(dial);
div.appendChild(btn);
div.appendChild(result);

document.getElementById("dial").addEventListener("click", function (e) {
  e.preventDefault();
  const dial = document.getElementById("ussd").value;
  const result = document.getElementById("results");

  if (dial === "") {
    result.style.color = "red";
    result.innerHTML = "YOU DIDN'T TYPE ANYTHING";
  } else if (dial === "*342#") {
    document.body.removeChild(div);
    document.body.appendChild(plans);
    plans.appendChild(options)
    plans.appendChild(input);
    plans.appendChild(button);
    plans.appendChild(message);

    document.getElementById("submit").addEventListener("click", function (e) {
      e.preventDefault();
      const input = document.getElementById("input").value;
      const message = document.getElementById("message");

      if (input ==1) {
        message.style.color = "green";
        message.innerHTML = "YOU CHOSE OUR DAILY PLAN";
        document.body.removeChild(plans);
        document.body.appendChild(dayPlan);
        dayPlan.appendChild(dayH2);
        dayPlan.appendChild(dayOpt);
        dayPlan.appendChild(dayInput);
        dayPlan.appendChild(dayBtn);
        dayPlan.appendChild(dayMgs);



        document.getElementById('dayBtn').addEventListener('click', function(e){
        const dayInput=document.getElementById('dayInput').value;
        const dayMgs=document.getElementById('dayMgs');


        if(dayInput==""){
          dayMgs.style.color="red";
          dayMgs.innerHTML="YOU DIDN'T SELECT A PACKAGE";
        }else if(dayInput==1){
          dayMgs.style.color="green";
          dayMgs.innerHTML="YOU'VE SUBCRIBED TO 75MB WITH N75";
        }else if(dayInput==2){
          dayMgs.style.color="green";
          dayMgs.innerHTML="YOU'VE SUBCRIBED TO 110MB WITH N100"
        }else if(dayInput==3) {
          dayMgs.style.color="green";
          dayMgs.innerHTML="YOU'VE SUBCRIBED TO 230MB WITH N200";
        }else if(dayInput==5){
           dayMgs.style.color="green";
          dayMgs.innerHTML="YOU'VE SUBCRIBED TO 500MB WITH N350";
        
        }else if(dayInput==6){
           dayMgs.style.color="green";
          dayMgs.innerHTML="YOU'VE SUBCRIBED TO 1GB WITH N500";
        
        }else if(dayInput==7){
           document.body.removeChild(dayPlan)
           document.body.appendChild(plans)
        }else{
          dayMgs.style.color="red";
          dayMgs.innerHTML="INVALID NUMBER BRO";
        }

        });



      } else if (input ==2) {
        message.innerHTML = "YOU CHOSE OUR WEEKLY PLAN";
        message.innerHTML = " YOU CHOSE OUR MONTHLY PLAN";
        document.body.removeChild(plans);
        document.body.appendChild(weekPlan);
        weekPlan.appendChild(weekH2);
        weekPlan.appendChild(weekOpt);
        weekPlan.appendChild(weekInput)
        weekPlan.appendChild(weekBtn);
        weekPlan.appendChild(weekMgs);

        document.getElementById('weekBtn').addEventListener('click',function(e){
          const weekInput=document.getElementById('weekInput').value;
          const weekMgs=document.getElementById('weekMgs');


          if(weekInput==""){
            weekMgs.style.color='red';
            weekMgs.innerHTML='GUY...U NOR TYPE ANYTHING??'
          }else if(weekInput=="1"){
            weekMgs.style.color='green';
            weekMgs.innerHTML='YOU JUST SUBCRIBED 1.2GB FOR N750';
          
          }else if(weekInput=="2"){
            weekMgs.style.color='green';
            weekMgs.innerHTML='YOU JUST SUBCRIBED 500MB FOR N500';
          
          }else if(weekInput=="3"){
            weekMgs.style.color='green';
            weekMgs.innerHTML='YOU JUST SUBCRIBED 1GB FOR N800';
          
          }else if(weekInput=="4"){
            weekMgs.style.color='green';
            weekMgs.innerHTML='YOU JUST SUBCRIBED 1.5GB FOR N1000';
          
          }else if(weekInput=="5"){
            weekMgs.style.color='green';
            weekMgs.innerHTML='YOU JUST SUBCRIBED 3.5GB FOR 1500';
          
          }else if(weekInput=="6"){
            weekMgs.style.color='green';
            weekMgs.innerHTML='YOU JUST SUBCRIBED 6GB FOR N2500';
          
          }else if(weekInput=="7"){
            weekMgs.style.color='green';
            weekMgs.innerHTML='YOU JUST SUBCRIBED 11GB FOR N3500';
            
          
          }else if(weekInput=="8"){
            weekMgs.style.color='green';
            weekMgs.innerHTML='YOU JUST SUBCRIBED 20GB FOR N5000';
          
          }else if(weekInput=="9"){
            document.body.removeChild(weekPlan);
            document.body.appendChild(plans);

          }else{
            weekMgs.style.color='red';
            weekMgs.innerHTML="INVALID NUMBER";
          }
        });

      } else if (input ==3) {
        message.style.color = "green";
        message.innerHTML = " YOU CHOSE OUR MONTHLY PLAN";
        document.body.removeChild(plans);
        document.body.appendChild(monthlyPlan);
      } else if (input ==4) {
        document.body.removeChild(plans);
        document.body.appendChild(div);
      } else {
        message.style.color = "red";
        message.innerHTML = " INVALID NUMBER";
      }
    });
  } else if (dial === "*226#") {
    result.style.color = "green";
    result.innerHTML = "YOU CHOSE OUR OTHER PLAN";
  } else {
    result.style.color = "red";
    result.innerHTML = "INVALID USSD CODE";
  }
});
