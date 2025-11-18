var arr = [
  {
    teamName: "Gujarat Titans",
    winPercent: "70%",
    captain: "Shubman Gill",
    primaryColor: "#1f8ac0",
    secondaryColor: "#0a2239",
    img: "gt.avif",
    totalTrophies: 1
  },
  {
    teamName: "Mumbai Indians",
    winPercent: '90%',
    captain: "Hardik Pandya",
    primaryColor: "#004ba0",
    img: "mi.avif",
    secondaryColor: "#gold",
    totalTrophies: 5
  },
  {
    teamName: "Kolkata Knight Riders",
    winPercent: '80%',
    captain: "Ajinkya Rahane",
    primaryColor: "#3a225d",
    secondaryColor: "#d4af37",
    img: "kkr.avif",
    totalTrophies: 3
  },
  {
    teamName: "Chennai Super Kings",
    winPercent: '100%',
    captain: "Ruturaj Gaikwad",
    primaryColor: "#f9d616",
    secondaryColor: "#00509e",
    img: "csk.avif",
    totalTrophies: 5
  },
  {
    teamName: "Royal Challengers Bengaluru",
    winPercent: '70%',
    captain: "Rajat Patidar",
    primaryColor: "#d81e1e",
    secondaryColor: "#000000",
    img: "rcb.avif",
    totalTrophies: 1
  },
  {
    teamName: "Rajasthan Royals",
    winPercent: '60%',
    captain: "Riyan Parag",
    primaryColor: "#ea1a7f",
    secondaryColor: "#004aad",
    img: "rr.avif",
    totalTrophies: 1
  },
  {
    teamName: "Lucknow Super Giants",
    winPercent: '70%',
    captain: "Rishabh Pant",
    primaryColor: "#2abdbb",
    secondaryColor: "#f28f3b",
    img: "lsg.avif",
    totalTrophies: 0
  },
  {
    teamName: "Sunrisers Hyderabad",
    winPercent: '80%',
    captain: "Pat Cummins",
    primaryColor: "#f46f1c",
    secondaryColor: "#000000",
    img: "srh.avif",
    totalTrophies: 1
  },
  {
    teamName: "Delhi Capitals",
    winPercent: '70%',
    captain: "Axar Patel",
    primaryColor: "#1746a2",
    secondaryColor: "#e11d48",
    img: "dc.avif",
    totalTrophies: 0
  },
  {
    teamName: "Punjab Kings",
    winPercent: "90%",
    captain: "Shreyas Iyer",
    primaryColor: "#c40014",
    secondaryColor: "#f7d117",
    img: "pbks.avif",
    totalTrophies: 0
  }
];

var btn = document.querySelector('button')
var details = document.querySelector('#details')
var image = document.querySelector('#image')
var h2 = document.querySelector('h2')
var h3 = document.querySelector('h3')
var h4 = document.querySelector('h4')
var h5 = document.querySelector('h5')

var main = document.querySelector('main')

btn.addEventListener('click',function(){

    var winner = arr[Math.floor(Math.random()*arr.length)]

    h2.innerHTML = winner.teamName
    h3.innerHTML = winner.winPercent
    h4.innerHTML = winner.captain
    h5.innerHTML = winner.totalTrophies
    image.src = winner.img;
    details.style.backgroundColor = winner.secondaryColor
    main.style.backgroundColor = winner.primaryColor
    // console.log(winner)
    
})