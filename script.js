var ctime=document.querySelector("#ctime");
var cdate=document.querySelector("#cdate");
var cday=document.querySelector("#cday");
cdate.innerHTML=" "
cday.innerHTML=" "
  
setInterval(()=>{
    let hrs,min,sec,status
    let dateobj=new Date()
    hrs=dateobj.getHours()
    status=hrs<12?"AM":"PM"
    hrs=hrs%12||12
    min=dateobj.getMinutes()
    sec=dateobj.getSeconds()
    hrs=hrs<10? `0${hrs}`:hrs
    min=min<10? `0${min}`:min
    sec=sec<10? `0${sec}`:sec
    ctime.innerHTML=`${hrs}:${min}:${sec} ${status}`
},1000)
let dateobj=new Date()
cdate.innerHTML=dateobj.toLocaleDateString()
const days = {0:'Sunday', 1:'Monday', 2:'Tuesday', 3:'Wednesday', 4:'Thursday', 5:'Friday', 6:'Saturday'
}
    cday.innerHTML = days[dateobj.getDay()]
