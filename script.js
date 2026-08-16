const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
addEventListener("load",()=>setTimeout(()=>$("#loader").classList.add("hide"),800));

const canvas=$("#particles"),ctx=canvas.getContext("2d");let pts=[];
function resize(){canvas.width=innerWidth;canvas.height=innerHeight}resize();addEventListener("resize",resize);
for(let i=0;i<60;i++)pts.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.5+.4,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25});
(function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>canvas.width)p.vx*=-1;if(p.y<0||p.y>canvas.height)p.vy*=-1;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fillStyle="#00e5ff88";ctx.fill()});requestAnimationFrame(draw)})();

$("#menuBtn").onclick=()=>$("#navlinks").classList.toggle("open");
$$(".navlinks a").forEach(a=>a.onclick=()=>$("#navlinks").classList.remove("open"));
$("#theme").onclick=()=>{document.body.classList.toggle("light");$("#theme").textContent=document.body.classList.contains("light")?"☾":"☀"};

const words=["dynamic websites.","modern applications.","Java solutions.","clean user experiences."];let wi=0,ci=0,del=false;
function type(){let w=words[wi];$("#typing").textContent=w.slice(0,ci);if(!del&&ci<w.length){ci++;setTimeout(type,65)}else if(!del){del=true;setTimeout(type,1100)}else if(ci){ci--;setTimeout(type,30)}else{del=false;wi=(wi+1)%words.length;setTimeout(type,200)}}type();

const skills=[
["Java",92,"Core Java · OOP · Collections · Exception Handling"],
["SQL / MySQL",86,"SQL · DBMS · Joins · Database Management"],
["HTML5 / CSS3",90,"Responsive UI · Semantic HTML · Bootstrap"],
["JavaScript",82,"DOM · Events · ES6+ · Frontend Development"],
["Spring Boot",76,"REST APIs · MVC · Backend Development"],
["JDBC / Servlets / JSP",70,"Java Web · Database Connectivity"],
["Git & GitHub",78,"Version Control · Repositories"],
["Postman",72,"API Testing · REST API Validation"],
["C / C++",68,"Programming Fundamentals"],
["Additional",74,"CRUD · API Integration · Authentication · MVC"]
];
$("#skillsList").innerHTML=skills.map(s=>`<article class="skill reveal"><div class="skilltop"><b>${s[0]}</b><em>${s[1]}%</em></div><div class="bar"><i data-w="${s[1]}%"></i></div><small>${s[2]}</small></article>`).join("");

const projects=[
["java","👨‍💼","Employee Management System","Web application for managing employee records with CRUD operations and REST APIs.",["Java","Spring Boot","REST API","MySQL"],"Developed an employee management application with CRUD operations, Spring Boot REST APIs, MySQL database integration, responsive HTML/CSS/JavaScript pages and Postman API testing."],
["java","🛒","E-Commerce Web Application","E-commerce application for products, customers, carts and order management.",["Java","Spring Boot","REST API","MySQL"],"Built an e-commerce application with product listing, search, cart and order management, REST APIs, MySQL integration, basic authentication and responsive frontend validation."],
["java","📝","Notes Manager","Application to create, update, view and manage personal notes.",["Java","Database","HTML","CSS","JavaScript"],"Created a user-friendly notes management application with CRUD functionality and applied classes, objects, methods and data-handling concepts."],
["web","💻","Developer Portfolio","Dynamic responsive portfolio with animations, filters, theme switching and contact features.",["HTML5","CSS3","JavaScript"],"A dynamic portfolio website designed to present Nikhil's education, technical skills, projects, training and contact information."],
["python","📊","Customer Churn Analytics","Interactive dashboard for exploring customer churn data and business insights.",["Python","Streamlit","Pandas"],"Interactive analytics dashboard project included in the developer portfolio project history."],
["python","📋","Task Management System","Productivity application for creating, organizing and tracking tasks.",["Python","Streamlit","Database"],"Task-focused application project included in the developer portfolio project history."]
];

function render(filter="all"){let data=projects.filter(p=>filter==="all"||p[0]===filter);$("#projectsList").innerHTML=data.map((p,i)=>`<article class="project reveal show"><div class="projecttop"><span class="icon">${p[1]}</span><span class="projectindex">${String(i+1).padStart(2,"0")}</span></div><h3>${p[2]}</h3><p>${p[3]}</p><div class="tags">${p[4].map(x=>`<span>${x}</span>`).join("")}</div><button class="details" data-title="${p[2]}" data-text="${p[5]}">View details ↗</button></article>`).join("");$$(".details").forEach(b=>b.onclick=()=>{$("#modalTitle").textContent=b.dataset.title;$("#modalText").textContent=b.dataset.text;$("#modal").classList.add("open")})}render();
$$(".filters button").forEach(b=>b.onclick=()=>{$$(".filters button").forEach(x=>x.classList.remove("active"));b.classList.add("active");render(b.dataset.filter)});
$("#close").onclick=()=>$("#modal").classList.remove("open");$("#modal").onclick=e=>{if(e.target.id==="modal")$("#modal").classList.remove("open")};

const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("show");e.target.querySelectorAll?.(".bar i").forEach(i=>i.style.width=i.dataset.w);e.target.querySelectorAll?.("[data-count]").forEach(x=>{let t=+x.dataset.count,n=0,step=Math.ceil(t/30);let q=setInterval(()=>{n=Math.min(t,n+step);x.textContent=n;if(n>=t)clearInterval(q)},25)})}}),{threshold:.12});$$(".reveal").forEach(x=>obs.observe(x));

addEventListener("scroll",()=>{window.scrollY>25?$("#header").classList.add("scrolled"):$("#header").classList.remove("scrolled");let cur="home";$$("section[id]").forEach(s=>{if(scrollY>=s.offsetTop-180)cur=s.id});$$(".navlinks a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+cur))});
$("#year").textContent=new Date().getFullYear();

$("#form").onsubmit=e=>{e.preventDefault();let n=$("#name").value.trim(),em=$("#email").value.trim(),m=$("#message").value.trim();if(!n||!em||!m)return;$("#status").textContent="Opening your email app...";location.href=`mailto:bangalnikhil125@gmail.com?subject=${encodeURIComponent("Portfolio contact from "+n)}&body=${encodeURIComponent("Name: "+n+"\nEmail: "+em+"\n\n"+m)}`};
