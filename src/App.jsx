 import React from 'react'
import Crad from './components/Crad'

 const App = () => {
  const jobOpenings = [
    {
      brandLogo: "https://logo.clearbit.com/google.com",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      payPerHour: 65,
      location: "Bengaluru"
    },
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      datePosted: "2 weeks ago",
      post: "Backend Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      payPerHour: 85,
      location: "Chennai"
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      datePosted: "10 days ago",
      post: "SDE 1",
      tag1: "Full Time",
      tag2: "Junior Level",
      payPerHour: 55,
      location: "Hyderabad"
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      companyName: "Apple",
      datePosted: "3 weeks ago",
      post: "iOS Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      payPerHour: 90,
      location: "Mumbai"
    },
    {
      brandLogo: "https://logo.clearbit.com/netflix.com",
      companyName: "Netflix",
      datePosted: "1 week ago",
      post: "Data Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      payPerHour: 100,
      location: "Bengaluru"
    },
    {
      brandLogo: "https://logo.clearbit.com/microsoft.com",
      companyName: "Microsoft",
      datePosted: "4 days ago",
      post: "Cloud Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      payPerHour: 70,
      location: "Mumbai"
    },
    {
      brandLogo: "https://logo.clearbit.com/tesla.com",
      companyName: "Tesla",
      datePosted: "2 weeks ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      payPerHour: 60,
      location: "Chennai"
    },
    {
      brandLogo: "https://logo.clearbit.com/openai.com",
      companyName: "OpenAI",
      datePosted: "6 days ago",
      post: "Machine Learning Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      payPerHour: 120,
      location: "Bengaluru"
    },
    {
      brandLogo: "https://logo.clearbit.com/oracle.com",
      companyName: "Oracle",
      datePosted: "3 weeks ago",
      post: "Database Administrator",
      tag1: "Full Time",
      tag2: "Mid Level",
      payPerHour: 75,
      location: "Hyderabad"
    },
    {
      brandLogo: "https://logo.clearbit.com/adobe.com",
      companyName: "Adobe",
      datePosted: "8 days ago",
      post: "UI/UX Designer",
      tag1: "Part Time",
      tag2: "Junior Level",
      payPerHour: 50,
      location: "Mumbai"
    }
  ];
  
  

  
   return (
     <div className='parent'>
      {jobOpenings.map(function(elem){
        console.log();
        return <Crad company={elem.companyName} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay}  brandLogo={elem.brandLogo} datePosted={elem.datePosted}/>
      })}
   
     </div>
   )
 }
 
 export default App