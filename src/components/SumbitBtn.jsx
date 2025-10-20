const SumbitBtn = ({ text, onClick }) => {

  return (
    <>
    <div style={{border:`2px solid #8D5F8C`, borderRadius:10, backgroundColor:`#DDC3C3`,cursor: 'pointer'}} onClick={onClick}><h3 style={{margin:10}}>{text}</h3></div>
    </>
  )
}

export default SumbitBtn
