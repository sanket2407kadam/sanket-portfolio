import { motion } from "framer-motion";


function Hero(){

return(

<>

<style>{`

.hero{

  min-height:90vh;

  display:flex;

  justify-content:center;

  align-items:center;

  padding:120px 8% 80px;

  background:#f8fafc;

}



.hero-container{

  max-width:1000px;

  width:100%;

  display:flex;

  justify-content:center;

  align-items:center;

}



.hero-content{

  max-width:850px;

  text-align:center;

}



.hero-content h1{

  font-size:60px;

  color:#2563eb;

  font-weight:700;

  line-height:1.2;

  margin-bottom:15px;

}



.hero-content h2{

  font-size:34px;

  color:#111827;

  margin-bottom:20px;

}



.hero-content p{

  font-size:18px;

  color:#4b5563;

  line-height:1.8;

  margin:0 auto 35px;

  max-width:750px;

}



/* Buttons */


.buttons{

  display:flex;

  justify-content:center;

  align-items:center;

  gap:25px;

  margin-top:35px;

  flex-wrap:wrap;

}



.btn{

  width:190px;

  height:52px;

  display:flex;

  justify-content:center;

  align-items:center;

  border-radius:10px;

  background:#2563eb;

  color:white;

  font-size:16px;

  font-weight:600;

  text-decoration:none;

  border:2px solid #2563eb;

  transition:.3s;

}



.btn:hover{

  background:#1d4ed8;

  transform:translateY(-4px);

}



.secondary-btn{

  background:white;

  color:#2563eb;

}



.secondary-btn:hover{

  background:#2563eb;

  color:white;

}





@media(max-width:768px){


.hero{

 padding:100px 5% 60px;

}



.hero-content h1{

 font-size:42px;

}



.hero-content h2{

 font-size:26px;

}



.hero-content p{

 font-size:16px;

}



.btn{

 width:240px;

}


}


`}</style>





<section className="hero" id="home">


<div className="hero-container">


<div className="hero-content">



<motion.h1

initial={{
opacity:0,
y:50
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:0.8
}}

>

Hi, I'm Sanket Kadam

</motion.h1>





<motion.h2

initial={{
opacity:0
}}

animate={{
opacity:1
}}

transition={{
delay:0.4
}}

>

Java Full Stack Developer

</motion.h2>





<p>

I build scalable and secure web applications using
Java, Spring Boot, React.js, Hibernate and PostgreSQL.
Experienced in developing REST APIs, backend systems,
database solutions and modern full-stack applications
with strong knowledge of OOP concepts and software development practices.

</p>





<div className="buttons">


<a

href="#projects"

className="btn"

>

View Projects

</a>





<a

href="/resume.pdf"

download="Sanket_Kadam_Resume.pdf"

className="btn secondary-btn"

>

Download Resume

</a>


</div>



</div>


</div>


</section>


</>

)

}


export default Hero;