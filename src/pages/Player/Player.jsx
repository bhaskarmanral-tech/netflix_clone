// import React, { useEffect, useState } from 'react'
// import "./Player.css"
// import back_arrow_icon from "../../assets/back_arrow_icon.png"
// import { useNavigate, useParams } from 'react-router-dom'

// const Player = () => {
 
//   const{id}=useParams();
//   const navigate=useNavigate()
//   const[apidata,setapidata]=useState({
//     name:"",
//     key:"",
//     type:"",
//     published_at:""
// })
//   const options = {
//     method: 'GET',
//     headers: {
//      accept: 'application/json',
//      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNzFkZDE5Y2JhN2JkNTg1YTg0YmJiODU2YzQ3MDlhMSIsIm5iZiI6MTc2MTEyNzU4NS43OTAwMDAyLCJzdWIiOiI2OGY4YWNhMTM0MzliZDg0NWFkYmMzYWYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.j_Vhrxp7XcOkKonhTEwKSH4W41Zx8IIlTl4RPlcfhA8'
//     }
//   };

// useEffect(()=>{
//   fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
//     .then(res => res.json())
//     .then(res => setapidata(res.results[0]))
//     .catch(err => console.error(err));
// },[id])

//   return (
//     <div className='player'>
//      <img src={back_arrow_icon} alt="" onClick={()=>{navigate(-1)}}/>
//      <iframe src={`https://www.youtube.com/embed/${apidata.key}`} frameBorder="0" height='90%' width='90%' allowFullScreen title="Trailer"/>
//      <div className="player_info">
//       <p>{apidata.name}</p>
//       <p>{apidata.published_at.slice(0,10)}</p>
//       <p>{apidata.type}</p>
//       </div> 
//     </div>
//   )
// }

// export default Player

import React, { useEffect, useState } from 'react';
import "./Player.css";
import back_arrow_icon from "../../assets/back_arrow_icon.png";
import { useNavigate, useParams } from 'react-router-dom';

const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [apidata, setapidata] = useState({
    name: "",
    key: "",
    type: "",
    published_at: ""
  });

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNzFkZDE5Y2JhN2JkNTg1YTg0YmJiODU2YzQ3MDlhMSIsIm5iZiI6MTc2MTEyNzU4NS43OTAwMDAyLCJzdWIiOiI2OGY4YWNhMTM0MzliZDg0NWFkYmMzYWYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.j_Vhrxp7XcOkKonhTEwKSH4W41Zx8IIlTl4RPlcfhA8'
    }
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => {
        if (res.results && res.results.length > 0) {
          setapidata(res.results[0]);
        }
      })
      .catch(err => console.error(err));
  }, [id]);

  return (
    <div className="player">
      <img
        src={back_arrow_icon}
        alt="Back"
        onClick={() => navigate(-1)}
        className="back-icon"
      />
      <iframe
        src={`https://www.youtube.com/embed/${apidata.key}`}
        frameBorder="0"
        height="90%"
        width="90%"
        allowFullScreen
        title="Trailer"
      />
      <div className="player_info">
        <p>{apidata.name}</p>
        <p>{apidata.published_at?.slice(0, 10)}</p>
        <p>{apidata.type}</p>
      </div>
    </div>
  );
};

export default Player;
