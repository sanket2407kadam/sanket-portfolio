function Projects() {


  const projects = [

    {
      title: "FinNova - Digital Banking System",

      description:
        "A secure digital banking application built using React.js, Spring Boot and PostgreSQL with user authentication, account management and transaction features.",

      tech:
        "React.js | Spring Boot | PostgreSQL | REST API | JWT Authentication"

    },


    {
      title: "LearnSphere - E-Learning Platform",

      description:
        "An online learning platform developed using Java Spring Boot where users can explore courses, manage learning content and access structured educational resources.",

      tech:
        "Java | Spring Boot | JSP | Hibernate | JPA | PostgreSQL"

    }

  ];



  return (

    <>


    <style>{`

    #projects{

      padding:90px 8%;

      background:#ffffff;

    }



    .projects-title{

      text-align:center;

      font-size:40px;

      font-weight:700;

      color:#2563eb;

      margin-bottom:50px;

    }





    .projects-container{


      max-width:900px;

      margin:auto;

      display:grid;

      grid-template-columns:repeat(auto-fit,minmax(350px,1fr));

      gap:35px;


    }





    .project-card{


      background:#f8fafc;

      padding:30px;

      border-radius:15px;

      border:1px solid #e5e7eb;

      min-height:320px;

      display:flex;

      flex-direction:column;

      justify-content:space-between;

      transition:.3s;


    }





    .project-card:hover{


      transform:translateY(-8px);

      box-shadow:
      0 15px 35px rgba(0,0,0,.12);


    }





    .project-card h3{


      font-size:24px;

      color:#111827;

      margin-bottom:20px;

      line-height:1.4;


    }





    .project-card p{


      color:#4b5563;

      font-size:16px;

      line-height:1.8;

      margin-bottom:25px;


    }





    .tech{


      background:#dbeafe;

      color:#2563eb;

      padding:12px 15px;

      border-radius:8px;

      font-size:14px;

      font-weight:600;

      line-height:1.6;


    }





    @media(max-width:768px){


      #projects{

        padding:70px 5%;

      }



      .projects-title{

        font-size:32px;

      }



      .projects-container{

        grid-template-columns:1fr;

      }



      .project-card{

        min-height:auto;

      }


    }



    `}</style>





    <section id="projects">


      <h2 className="projects-title">

        Projects

      </h2>





      <div className="projects-container">



      {

        projects.map((project,index)=>(


          <div

          className="project-card"

          key={index}

          >



            <div>


              <h3>

                {project.title}

              </h3>





              <p>

                {project.description}

              </p>


            </div>





            <div className="tech">

              {project.tech}

            </div>



          </div>



        ))

      }



      </div>



    </section>



    </>

  );

}


export default Projects;