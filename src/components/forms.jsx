import { useState } from "react";
import { Person } from "../models/person"
import { EducationExp } from "../models/educationexp";
import { JobExp } from "../models/jobexp";


export function PersonForm({person, setPerson}){


    const [name, setName] = useState("")

    const [phone, setPhone] = useState("")

    const [email, setEmail] = useState("")

    const [submitted, setSubmitted] = useState(false);

    const [toEdit, setEdited] = useState(false);

    const fieldsAreEmpty = () => {
        return (name == "") || (email == "") || (phone == "")
    }

    //create the general outline of the form.
    const helperFunc = (submitted, toEdit) => {
        if(!submitted){
            return (
                <input type="submit" value="submit" onClick={ () => {
                    if(fieldsAreEmpty()){
                        return;
                    }
                    setSubmitted(true);
                    setName("")
                    setPhone("")
                    setEmail("")
                    person.name = name;
                    person.phone = phone;
                    person.email = email;
                    setPerson(person.copyInstance())
                }}/>
            )
        }else if(toEdit){
            return (
                <input type="submit" value="Update" onClick={() => {
                    if(fieldsAreEmpty()){
                        return;
                    }
                    person.name = name;
                    person.phone = phone;
                    person.email = email;
                    setEdited(false)
                    setPerson(person.copyInstance())
                }}/>
            )
        }else{
            return null;
        }
    }

    const handleFormSubmission = (event) => {
        event.preventDefault();

        
    }

    return (

        <>

        <form onSubmit={handleFormSubmission}>
            
            <div className="formItem">
                Name:
                <input
                    type="text"
                    onChange={(event) => setName(event.target.value)}
                    value={name}
                />
            </div>
            <div className="formItem">
                Phone:
                <input
                    type="text"
                    onChange={(event) => setPhone(event.target.value)}
                    value={phone}
                />
            </div>
            <div className="formItem">
                Email:
                <input
                    type="text"
                    onChange={(event) => setEmail(event.target.value)}
                    value={email}
                />
            </div>


            {
                helperFunc(submitted, toEdit)
            }

            {
                ((submitted && !toEdit) && <div>

                    <h3> Name: {person.name}</h3>
                    <h3> Phone: {person.phone} </h3>
                    <h3> Email: {person.email} </h3>

                    <button onClick={() => {
                        person.name = "";
                        person.phone = "";
                        person.email = "";
                        setEmail("")
                        setPhone("")
                        setName("")
                        setPerson(new Person("", "", ""));
                        setSubmitted(false);
                        setEdited(false);
                    }}>
                        delete
                    </button>
                    <button onClick={() => {
                        setName(person.name);
                        setPhone(person.phone);
                        setEmail(person.email);
                        setEdited(true)
                    }}>
                        edit
                    </button>
                </div>
                )
            }
        </form>
        </>
    )

    //when submitted, set submitted = true and setPerson to the copyInstance so that the bottom banner appears.

    //banner only appears when toEdit is false and submitted is true

    //when user clicks Update, set toEdit = true and setPerson to the copyInstance. if toEdit is true, preload the form inputs (boolean conditions)

    //when user deletes, set submitted=false, toEdit=false, and setPerson(new Person("", "", ""))
    
}


export function EducationExpForm({schools}){

    const [submit, setSubmit] = useState(false)

    const [edit, setEdit] = useState(false)

    const [name, setName] = useState("")

    const [startDate, setStartDate] = useState("")

    const [endDate, setEndDate] = useState("")

    const [focus, setFocus] = useState("")

    const [currentSchool, setCurrentSchool] = useState(null)

    console.log(schools)
    

    const clearFields = () => {
        setName("")
        setStartDate("")
        setEndDate("")
        setFocus("")
    }


    const fieldsAreEmpty = () => {
        return (name == "") || (startDate == "") || (endDate == "") || (focus == "")
    }

    const handleFormSubmit = (event) => {
        event.preventDefault();
        console.log(fieldsAreEmpty())
        if(!edit && !fieldsAreEmpty()){
            const school = new EducationExp(name, focus, startDate, endDate);
            schools.push(school)
            clearFields()
            setSubmit(true)
        }else if(edit && !fieldsAreEmpty()){
            currentSchool.schoolName = name;
            currentSchool.startDate = startDate;
            currentSchool.endDate = endDate;
            currentSchool.concentration = focus;
            setCurrentSchool(null)
            clearFields()
            setEdit(false)
        }
    }


    const onDelete = (school) => {
        let index = schools.indexOf(school);
        schools.splice(index, 1);
        if(schools.length == 0){
            setSubmit(false)
            setEdit(false)
        }
        clearFields();
    }
    const buttonHelperFunc = (toEdit) => {
        if(toEdit){
            return <input type="submit" value="Update"/>
        }else{
            return <input type="submit" value="Add School"/>
        }
    }

    const onEdit = (school) => {
        setEdit(true)
        setCurrentSchool(school)
        setName(school.schoolName);
        setStartDate(school.startDate);
        setEndDate(school.endDate);
        setFocus(school.concentration);
    }

    return (
        <>
        <form onSubmit = {handleFormSubmit}>
            <div className="formItem">
                School Name:
                <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                />
            </div>
            <div className="formItem">
                Start Date:
                <input
                    type="date"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                />
            </div>
            <div className="formItem">
                Focus:
                <input
                    type="text"
                    value={focus}
                    onChange={e => setFocus(e.target.value)}
                />
            </div>
            <div className="formItem">
                End Date:
                <input
                    type="date"
                    value={endDate}
                    onChange={e => setEndDate(e.target.value)}
                />
            </div>

            {
                buttonHelperFunc(edit)
            }

            {

                (submit || schools.length > 0) && (
                <div>
                    {schools.map(school => {
                        if(school == currentSchool){
                            return null
                        }
                        return <SchoolCard onEdit={onEdit} onDelete={onDelete} school={school} key={school.id}/>
                        })}
                </div>
                )
            }
        </form>


        </>
    )



    
}


function SchoolCard({school, onDelete, onEdit}){



   return ( 
   <div>
    <h3> School: {school.schoolName} </h3>
    <h3> Focus: {school.concentration} </h3>
    <h3> Start Date: {school.startDate}</h3>
    <h3> End Date: {school.endDate} </h3>
    <button onClick={() => onDelete(school)}>
        Delete
    </button>

    <button onClick={() => onEdit(school)}> Edit </button>
   </div>

   )
}


export function JobExpForm({jobs}){
    const [submit, setSubmit] = useState(false)

    const [edit, setEdit] = useState(false)

    const [compName, setCompName] = useState("")

    const [startDate, setStartDate] = useState("")

    const [endDate, setEndDate] = useState("")

    const [desc, setDesc] = useState("")

    const [inProgress, setInProgress] = useState(false);

    const [pos, setPos] = useState("")

    const [currentJob, setCurrentJob] = useState(null)

    const onDelete = (job) => {
        let index = jobs.indexOf(job);
        jobs.splice(index, 1);
        if(jobs.length == 0){
            setSubmit(false)
            setEdit(false)
        }
        clearFields();
    }

    const onEdit = (job) => {
        setEdit(true)
        setCurrentJob(job)
        setCompName(job.compName)
        setStartDate(job.startDate);
        setEndDate(job.endDate);
        setInProgress(job.inProgress);
        setDesc(job.desc);
        setPos(job.posTitle);
    }


    const clearFields = () => {
        setCompName("")
        setStartDate("")
        setEndDate("")
        setPos("")
        setDesc("")
        setInProgress(false)
    }

    const buttonHelperFunc = (toEdit) => {
        if(toEdit){
            return <input type="submit" value="Update"/>
        }else{
            return <input type="submit" value="Add School"/>
        }
    }


    const handleChecking = (e) => {
                    
                    setInProgress(e.target.checked);
                    console.log(inProgress);
                    if(e.target.checked == true){
                        setEndDate("");
                    }
                }

    const fieldsAreEmpty = () => {
        return (compName == "") || (startDate == "") || (endDate == "" && !inProgress) || (pos == "") || (desc == "")
    }

    const handleFormSubmit = (event) => {
        event.preventDefault()

      
        console.log(fieldsAreEmpty())
        if(!edit && !fieldsAreEmpty()){
            const job = new JobExp(compName, desc, pos, startDate, endDate, inProgress)
            jobs.push(job)
            clearFields()
            setSubmit(true)
        }else if(edit && !fieldsAreEmpty()){
            currentJob.compName = compName
            currentJob.desc = desc;
            currentJob.posTitle = pos;
            currentJob.startDate = startDate;
            currentJob.endDate = endDate;
            currentJob.inProgress = inProgress;
            setCurrentJob(null)
            clearFields()
            setEdit(false)
        }

    }

    

    return (
                <>
        <form onSubmit = {handleFormSubmit}>
            <div className="formItem">
                Company Name:
                <input
                    type="text"
                    value={compName}
                    onChange={e => setCompName(e.target.value)}
                />
            </div>
            <div className="formItem">
                Start Date:
                <input
                    type="date"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                />
            </div>
            <div className="formItem">
                Position Title
                <input
                    type="text"
                    value={pos}
                    onChange={e => setPos(e.target.value)}
                />
            </div>
            {!inProgress && (<div className="formItem">
                End Date:
                <input
                    type="date"
                    value={endDate}
                    onChange={e => setEndDate(e.target.value)}
                />
            </div>)
            }

            <div className="formItem">
                In Progress:

                <input type="checkbox" checked={inProgress} onChange = {e => handleChecking(e)} />
            </div>

            <div className="formItem">
                Description:
                <input
                    type="text"
                    value={desc}
                    onChange={e => setDesc(e.target.value)}
                />
            </div>

            {
                buttonHelperFunc(edit)
            }

            {

                (submit || jobs.length > 0) && (
                <div>
                    {jobs.map(job => {
                        if(job == currentJob){
                            return null
                        }
                        return <JobCard onEdit={onEdit} onDelete={onDelete} job={job} key={job.id}/>
                        })}
                </div>
                )
            }
        </form>


        </>
    )

    
}



function JobCard({job, onDelete, onEdit}){



return (
<div>
 <h3> Company: {job.compName} </h3>
 <h3> Position: {job.posTitle} </h3>
 <h3> Description: {job.desc} </h3>
 <h3> Start Date: {job.startDate}</h3>
 <h3> End Date: {job.inProgress ? "In Progress" : job.endDate} </h3>
 <button onClick={() => onDelete(job)}>
      Delete
 </button>
 <button onClick={() => onEdit(job)}> Edit </button>
</div>
)
}







