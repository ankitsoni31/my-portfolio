import React from 'react'
import './MyProject.css'
import mywork_data from '../../assets/mywork_data'
const MyProject = () => {
  return (
    <div id='project' className='myproject'>
      <div className="myproject-title">
        <h1>My Project</h1>
      </div>
      <div className="myproject-container">
       {mywork_data.map((work,index)=>{
          return <img key={index} src={work.w_img} alt="" />
       })}
      </div>
      <div className="myproject-showmore">
        <p>Show More <span>→</span></p>
      </div>
    </div>
  )
}

export default MyProject
