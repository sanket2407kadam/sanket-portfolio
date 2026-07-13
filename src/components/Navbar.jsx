import { useState } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaBars,
  FaTimes
} from "react-icons/fa";


function Navbar(){

const [open,setOpen] = useState(false);


const closeMenu = () => {

  setOpen(false);

};



return(

<>

<style>{`

html{

scroll-behavior:smooth;

}



.navbar{

position:fixed;

top:0;

left:0;

width:100%;

z-index:1000;

display:flex;

justify-content:space-between;

align-items:center;

padding:18px 8%;

background:white;

box-shadow:0 5px 20px rgba(0,0,0,.08);

}



.logo{

font-size:26px;

font-weight:700;

color:#111827;

}



.logo span{

color:#2563eb;

}



.menu{

display:flex;

list-style:none;

gap:35px;

}



.menu a{

text-decoration:none;

color:#374151;

font-weight:600;

transition:.3s;

}



.menu a:hover{

color:#2563eb;

}



.social{

display:flex;

align-items:center;

gap:20px;

}



.social a{

font-size:24px;

color:#111827;

transition:.3s;

}



.social a:hover{

color:#2563eb;

}



.menu-btn{

display:none;

background:none;

border:none;

font-size:26px;

cursor:pointer;

}





@media(max-width:900px){



.navbar{

padding:18px 5%;

}



.menu-btn{

display:block;

}



.menu{

position:absolute;

top:70px;

left:0;

width:100%;

background:white;

flex-direction:column;

align-items:center;

gap:25px;

padding:30px 0;

transform:translateY(-150%);

transition:.3s;

box-shadow:0 10px 20px rgba(0,0,0,.08);

}



.menu.active{

transform:translateY(0);

}



.social{

display:none;

}



}



`}</style>



<nav className="navbar">


<h2 className="logo">

Sanket <span>Kadam</span>

</h2>




<ul className={open ? "menu active" : "menu"}>


<li>

<a href="#home" onClick={closeMenu}>
Home
</a>

</li>


<li>

<a href="#about" onClick={closeMenu}>
About
</a>

</li>


<li>

<a href="#skills" onClick={closeMenu}>
Skills
</a>

</li>


<li>

<a href="#projects" onClick={closeMenu}>
Projects
</a>

</li>


<li>

<a href="#contact" onClick={closeMenu}>
Contact
</a>

</li>


</ul>





<div className="social">


<a
href="https://github.com/sanket2407kadam"
target="_blank"
rel="noreferrer"
>

<FaGithub/>

</a>



<a
href="https://www.linkedin.com/in/sanket-kadam2004/"
target="_blank"
rel="noreferrer"
>

<FaLinkedin/>

</a>


</div>





<button

className="menu-btn"

onClick={()=>setOpen(!open)}

>

{

open ?

<FaTimes/>

:

<FaBars/>

}

</button>



</nav>



</>

)

}


export default Navbar;