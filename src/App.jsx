import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Person } from './models/person'
import { JobExp } from './models/jobexp'
import { EducationExp } from './models/educationexp'
import { EducationExpForm, JobExpForm, PersonForm } from './components/forms'

import {jsPDF} from "jspdf"



  const educationExps = []
  const jobExps = []

function App() {
  const [count, setCount] = useState(0)
  const [person, setPerson] = useState(new Person("", "", ""))

  return (
    <div>
      
      <header>
        <h1 className="heading">
          Resume/CV Builder
        </h1>
      </header>

      <PersonForm person={person} setPerson={setPerson} />
      <EducationExpForm schools={educationExps} />
      <JobExpForm jobs={jobExps} />

      <button onClick={(e) => {
        if(!personEmpty(person)){
          const doc = generateDocument(jobExps, educationExps, person);
          doc.save(person.name + " Resume.pdf")
        }
      }}> Create Resume </button>
      
      




      
  
    </div>

    )
  
}


function personEmpty(person){
  return person == null || person.name == "" || person.phone == "" || person.email == "";
}

//returns a jspdf document.
function generateDocument(jobs, schools, person){
  const doc = new jsPDF()

  // adding person name and stuff

  doc.text(person.name, 20, 20);
  doc.text(person.phone, 20, 40);
  doc.text(person.email, 20, 60);

  doc.text("Education: ", 100, 100);

  let yPos = 120
  for(let i = 0; i < schools.length; i++){
    if(yPos >= doc.internal.pageSize.getHeight() - 20){
      doc.addPage();
      yPos = 20;
    }
    addSchool(schools[i], doc, yPos);
    yPos += 80;
  }

  console.log(yPos);
  for(let a = 0; a < jobs.length; a++){
    if(yPos >= doc.internal.pageSize.getHeight() - 20){
      doc.addPage();
      yPos = 20;
    }
    addJob(jobs[a], doc, yPos);
    yPos += 100;
  }

  return doc;
}

function addSchool(school, doc, yPos){
  doc.text("School Name: " + school.schoolName, 20, yPos);
  doc.text("Degree: " + school.concentration, 20, yPos + 20);
  // doc.text("Field of Study: " + school.fieldOfStudy, 100, yPos + 40);
  doc.text("Start Year: " + school.startDate, 20, yPos + 40);
  doc.text("End Year: " + school.endDate, 20, yPos + 60);
}

function addJob(job, doc, yPos){

  doc.text("Company: " + job.compName, 20, yPos);
  doc.text("Title: " + job.posTitle, 20, yPos + 20);
  doc.text("Start Date: " + job.startDate, 20, yPos + 40);
  doc.text("End Date: " + job.endDate, 20, yPos + 60);
  doc.text("Description: " + job.desc, 20, yPos + 80);


}



export default App
