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

  padding:140px 8% 80px;

  background:#f8fafc;

}



.hero-container{

  display:flex;

  align-items:center;

  justify-content:center;

  gap:60px;

  max-width:1200px;

  width:100%;

}



.hero-content{

  max-width:750px;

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

  color:#1f2937;

  margin-bottom:20px;

}



.hero-content p{

  font-size:18px;

  color:#4b5563;

  line-height:1.8;

  margin-bottom:35px;

}





/* Buttons */


.buttons{

  display:flex;

  justify-content:center;

  align-items:center;

  gap:25px;

  margin-top:35px;

  width:100%;

  flex-wrap:wrap;

}



.btn{

  width:180px;

  height:50px;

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

  transform:translateY(-3px);

}



.secondary-btn{

  background:white;

  color:#2563eb;

}



.secondary-btn:hover{

  background:#2563eb;

  color:white;

}





/* Profile Image */


.hero-image{

  width:320px;

  height:320px;

  border-radius:20px;

  overflow:hidden;

  background:white;

  padding:10px;

  box-shadow:0 10px 30px rgba(0,0,0,.15);

}



.hero-image img{

  width:100%;

  height:100%;

  object-fit:cover;

  border-radius:15px;

}





@media(max-width:900px){


.hero{

  padding:120px 5% 60px;

}



.hero-container{

  flex-direction:column-reverse;

  gap:40px;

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



.buttons{

  justify-content:center;

}



.btn{

  width:250px;

}



.hero-image{

  width:250px;

  height:250px;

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

Building scalable, secure and modern web applications using
Java, Spring Boot, React.js, Hibernate and PostgreSQL.
Passionate about backend development, REST APIs,
OOP concepts and database design.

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








<motion.div

className="hero-image"

initial={{
opacity:0,
x:50
}}

animate={{
opacity:1,
x:0
}}

transition={{
duration:0.8
}}

>


<img

src="/profile.jpeg"

alt="Sanket Kadam Java Full Stack Developer"

/>


</motion.div>





</div>


</section>


</>

)

}


export default Hero;