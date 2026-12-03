function Features()
{
  return(
    <div className="features" 

  >
      <Featurecard
      device="android"
      description="bad"

      />
      <Featurecard
      device="android"
      description="moderate"
      />
      <Featurecard
      device="ios"
      description="good"
      />
    </div>
  )
}
function Featurecard({device,description,dark}){
  return(
    <div className="featurecard" >
      <h1>{device}</h1>
      <p>{description}</p>
    </div>
  )
}

export default Features