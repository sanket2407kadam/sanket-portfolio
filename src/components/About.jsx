function About(){

return(

<>

<style>{`

#about{

padding:100px 8%;

background:white;

}



.about-title{

text-align:center;

font-size:42px;

font-weight:700;

color:#2563eb;

margin-bottom:60px;

}



.about-container{

max-width:1100px;

margin:auto;

display:grid;

grid-template-columns:1fr 1fr;

gap:70px;

align-items:start;

}



.about-content{

padding-top:10px;

}



.about-content p{

font-size:17px;

line-height:2;

color:#4b5563;

margin-bottom:28px;

}



.about-content span{

color:#2563eb;

font-weight:600;

display:inline-block;

margin:0 5px;

}



.about-info{

background:#f8fafc;

padding:40px;

border-radius:15px;

border:1px solid #e5e7eb;

}



.about-info h3{

font-size:24px;

color:#111827;

margin-bottom:35px;

}



.info-item{

margin-bottom:28px;

color:#4b5563;

font-size:16px;

line-height:1.8;

}



.info-item strong{

color:#111827;

font-size:17px;

display:inline-block;

margin-bottom:5px;

}



@media(max-width:900px){


.about-container{

grid-template-columns:1fr;

gap:40px;

}


}



@media(max-width:768px){


#about{

padding:70px 5%;

}



.about-title{

font-size:32px;

margin-bottom:40px;

}



.about-info{

padding:25px;

}


}


`}</style>



<section id="about">


<h2 className="about-title">

About Me

</h2>



<div className="about-container">



<div className="about-content">


<p>

I am a passionate

<span>
Java Full Stack Developer
</span>

focused on building scalable, secure and user-friendly
web applications.

</p>



<p>

I have hands-on experience in

<span>
Java, Spring Boot, Hibernate, REST APIs, React.js and PostgreSQL
</span>

through developing real-world projects.

</p>



<p>

My interest lies in backend development,
database design and creating efficient software solutions
using modern technologies.

</p>



<p>

I continuously improve my skills in

<span>
Data Structures, OOP Concepts, System Design and Software Development Practices.
</span>

</p>


</div>





<div className="about-info">


<h3>
Personal Details
</h3>



<div className="info-item">

<strong>
Education
</strong>

<br/>

B.Sc. Information Technology

<br/>

Mumbai University (2022 - 2025)

</div>





<div className="info-item">

<strong>
Achievement
</strong>

<br/>

Winner - SEED Bug Bash Competition (2025)

</div>





<div className="info-item">

<strong>
Role
</strong>

<br/>

Java Full Stack Developer (Fresher)

</div>





<div className="info-item">

<strong>
Location
</strong>

<br/>

Mumbai, Maharashtra

</div>



</div>



</div>


</section>


</>

)

}


export default About;