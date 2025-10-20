const Description = ({ text }) => {

  return (
    <>
    <div style={{
      wordWrap: 'break-word',
      overflowWrap: 'break-word',
      whiteSpace: 'normal',
      width: '80%', 
      textAlign: 'center' 
    }} dangerouslySetInnerHTML={{ __html: text }}></div>
    </>
  )
}

export default Description
