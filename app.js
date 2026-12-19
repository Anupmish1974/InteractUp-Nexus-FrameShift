const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

const menuToggle = $("#menuToggle");
menuToggle.addEventListener("click", () => $("#mainNav").classList.toggle("open"));
$$('#mainNav a').forEach(a => a.addEventListener("click", () => $("#mainNav").classList.remove("open")));

const programData = {
  voice: {kicker:"FIND YOUR EXPRESSION", title:"Make your ideas<br>impossible to ignore.", text:"Practise speaking, debate and storytelling in a supportive environment that helps confidence grow through action.", pills:["Public speaking","Debate & JAM","Theatre","Fluency sessions"], link:"Find your circle"},
  career: {kicker:"BUILD YOUR CAREER TOOLKIT", title:"Skills that travel<br>beyond the classroom.", text:"Develop practical skills, strengthen your professional presence and learn alongside people from different fields.", pills:["Mock interviews","Personal branding","Peer learning","Career readiness"], link:"Explore opportunities"},
  build: {kicker:"FROM IDEAS TO EXECUTION", title:"Make something<br>real with others.", text:"Connect with collaborators, test early ideas and learn through startup challenges, live projects and shared execution.", pills:["Startup launchpad","Blueprint Syndicate","Live projects","Pitching"], link:"Meet fellow builders"},
  belong: {kicker:"FIND YOUR PEOPLE", title:"A wider world.<br>A closer community.", text:"Build genuine connections through supportive peer circles, campus chapters, community initiatives and global exchanges.", pills:["Connect Circle","Campus chapters","Social impact","Global meets"], link:"Join the community"}
};
$$(".program-tab").forEach(btn => btn.addEventListener("click", () => {
  $$(".program-tab").forEach(b => {b.classList.remove("active"); b.setAttribute("aria-selected","false");});
  btn.classList.add("active"); btn.setAttribute("aria-selected","true");
  const d = programData[btn.dataset.tab], box = $("#programContent");
  box.innerHTML = `<div class="program-kicker">${d.kicker}</div><h3>${d.title}</h3><p>${d.text}</p><div class="program-pills">${d.pills.map(x=>`<span>${x}</span>`).join("")}</div><div class="program-footer"><span>0${Object.keys(programData).indexOf(btn.dataset.tab)+1} / 04</span><a href="https://chat.whatsapp.com/LVXuFXetdjK0S8jAUXOZgh" target="_blank" rel="noreferrer">${d.link} ↗</a></div>`;
}));

const prompts = [
  "If you could redesign one thing about student life, what would it be?",
  "Is confidence something you are born with—or something you build?",
  "What is one skill every young person should learn before graduating?",
  "Describe a small idea that could make your community better.",
  "Should failure be celebrated more often? Tell us why.",
  "If you had one minute with your future self, what would you ask?"
];
let seconds = 30, interval = null;
function showTime(){ $("#timer").textContent = `00:${String(seconds).padStart(2,"0")}`; $("#timerBar").style.width = `${seconds/30*100}%`; }
$("#newPrompt").addEventListener("click", () => {
  if(interval) return;
  let next = prompts[Math.floor(Math.random()*prompts.length)];
  if(next === $("#promptText").textContent.replace(/[“”]/g,"")) next = prompts[(prompts.indexOf(next)+1)%prompts.length];
  $("#promptText").textContent = `“${next}”`; $("#boothHint").textContent = "A fresh prompt. Take a breath and begin.";
});
$("#startTimer").addEventListener("click", () => {
  if(interval){clearInterval(interval); interval=null; $("#startTimer").innerHTML="Resume challenge →"; $("#boothStatus").textContent="PAUSED"; return;}
  if(seconds===0){seconds=30;showTime();}
  $("#startTimer").textContent="Pause challengeⅡ"; $("#boothStatus").textContent="YOUR 30 SECONDS START NOW";
  $("#boothHint").textContent="Keep going. Your voice deserves the space.";
  interval=setInterval(()=>{
    seconds--;showTime();
    if(seconds<=0){clearInterval(interval);interval=null;$("#startTimer").textContent="Try again ↻";$("#boothStatus").textContent="CHALLENGE COMPLETE";$("#boothHint").textContent="You showed up. That’s a win. Try another prompt when you’re ready.";}
  },1000);
});
showTime();

const suggestions = {
 student:["Core Student Community","Meet peers, practise communication and explore campus chapters, competitions and skill-building experiences."],
 professional:["InteractUp Professionals","Connect across domains, exchange perspectives and discover networking, learning and collaboration opportunities."],
 builder:["Startup Launchpad & Blueprint Syndicate","Find collaborators, test ideas and explore pitching, peer learning and real-world execution pathways."],
 explorer:["Connect Circle & Open Community","Start with a welcoming peer circle, explore initiatives and discover the opportunities that match your interests."]
};
$$(".choice-list button").forEach(btn => btn.addEventListener("click",()=>{
  const [title,desc]=suggestions[btn.dataset.value];
  $("#resultTitle").textContent=title;$("#resultText").textContent=desc;
  $("#choiceList").hidden=true;$("#finderQuestion").hidden=true;$("#finderResult").hidden=false;$("#resetFinder").hidden=false;
  $("#finderStep").textContent="YOUR NEXT STEP";
}));
$("#resetFinder").addEventListener("click",()=>{
  $("#choiceList").hidden=false;$("#finderQuestion").hidden=false;$("#finderResult").hidden=true;$("#resetFinder").hidden=true;
  $("#finderStep").textContent="01 — YOUR CURRENT CHAPTER";
});
