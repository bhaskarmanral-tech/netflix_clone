import React, { useEffect,useState} from 'react'
import "./Titlecards.css"
import cards_data from "../../assets/cards/Cards_data"
import { Link } from 'react-router-dom'
import Player from '../../pages/Player/Player'

const Titlecards = ({title,category}) => {

    const[apidata,setapidata]=useState([]);

    const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkNzFkZDE5Y2JhN2JkNTg1YTg0YmJiODU2YzQ3MDlhMSIsIm5iZiI6MTc2MTEyNzU4NS43OTAwMDAyLCJzdWIiOiI2OGY4YWNhMTM0MzliZDg0NWFkYmMzYWYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.j_Vhrxp7XcOkKonhTEwKSH4W41Zx8IIlTl4RPlcfhA8'
     }
    };
  useEffect(()=>{
  fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setapidata(res.results))
  .catch(err => console.error(err));
  },[category])
    return (
      <div className='title'>
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className='titlecards'>
      {apidata.map((card,index)=>{
         return(
           <Link className='card' to={`/player/${card.id}`} key={index}>
            <img src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}` } alt="" />
            <p>{card.original_title}</p>
           </Link>
         )
      })}
      </div>
    </div>
  )
}

export default Titlecards
