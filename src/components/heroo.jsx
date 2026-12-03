function Heroo({title,description,buttontext,image}){
  return(
    <div className="heroo" >
      <h1>{title}</h1>
      <p>{description}</p>
      <button>{buttontext}</button>
      <div className="hero-image">{image}</div>
    </div>
  )
}
  export default Heroo;