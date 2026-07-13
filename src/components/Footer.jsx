import {
  FaGithub,
  FaLinkedin
} from "react-icons/fa";


function Footer(){

return(

<>

<style>{`

.footer{

  background:#020617;

  color:white;

  padding:50px 8% 25px;

}



.footer-container{

  max-width:900px;

  margin:auto;

  text-align:center;

}



.footer-logo{

  font-size:30px;

  font-weight:700;

  margin-bottom:15px;

}



.footer-logo span{

  color:#2563eb;

}



.footer-text{

  color:#94s3b8;

  font-size:16px;

  line-height:1.7;

  margin-bottom:30px;

}



.footer-social{

  display:flex;

  justify-content:center;

  gap:30px;

  margin-bottom:30px;

}



.footer-social a{

  color:#cbd5e1;

  font-size:30px;

  transition:.3s;

}



.footer-social a:hover{

  color:#2563eb;

  transform:translateY(-5px);

}



.footer-bottom{

  border-top:1px solid #1e293b;

  padding-top:20px;

  color:#94a3b8;

  font-size:14px;

}





@media(max-width:768px){


.footer{

  padding:40px 5% 20px;

}



.footer-logo{

  font-size:26px;

}



.footer-social{

  gap:25px;

}


}



`}</style>





<footer className="footer">


<div className="footer-container">



<div className="footer-logo">

Sanket <span>Kadam</span>

</div>





<p className="footer-text">

Java Full Stack Developer | Building scalable, secure and modern web applications using Java, Spring Boot, React.js, Hibernate and PostgreSQL.

</p>





<div className="footer-social">


<a

href="https://github.com/sanket2407kadam"

target="_blank"

rel="noreferrer"

>

<FaGithub/>

</a>





<a

href="https://www.linkedin.com/in/sanket-kadam2004"

target="_blank"

rel="noreferrer"

>

<FaLinkedin/>

</a>



</div>





<div className="footer-bottom">

© {new Date().getFullYear()} Sanket Kadam. All Rights Reserved.

</div>



</div>


</footer>


</>

)

}


export default Footer;