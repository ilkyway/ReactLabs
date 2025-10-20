const Header = ({ text , onBack}) => {

  return (
    <>
    <div style={{width:`100%`, justifyContent:`center`, alignItems:`center`, display:`flex`}}>
        <div style={{border:`2px solid #8D5F8C`, borderRadius:10, backgroundColor:`#DDC3C3`, position:`absolute`, left:10, cursor: 'pointer'}} onClick={onBack}><h2 style={{margin:10}}>Назад</h2></div>
        <h1>{text}</h1>
    </div>
    </>
  )
}

export default Header
