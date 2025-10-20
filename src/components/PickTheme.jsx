const PickTheme = ({changeTheme}) => {

  return (
    <>
    <div style={{width:`100%`, justifyContent:`center`, alignItems:`center`, display:`flex`}}>
        <h1>Виберіть тему</h1>
    </div>
    <div style={{height:`100%`, width:`100%`, justifyContent:`center`, alignItems:`center`, display:`flex`, flexDirection:`column`}}>
        <div style={{width:170, height:100 ,justifyContent:`center`, alignItems:`center`,display:`flex`, border:`2px solid #8D5F8C`, borderRadius:10, backgroundColor:`#DDC3C3`}}
        onClick={() => changeTheme(0)}>
            <h2 style={{textAlign:`center`}}>УМОВНІ ОПЕРАТОРИ</h2>
        </div>
        <div style={{marginTop:15,width:170, height:100, justifyContent:`center`, alignItems:`center`,display:`flex`, border:`2px solid #8D5F8C`, borderRadius:10, backgroundColor:`#DDC3C3`}}
        onClick={() => changeTheme(1)}>
            <h2>ЦИКЛИ</h2>
        </div>
        <div style={{marginTop:15,width:170, height:100, justifyContent:`center`, alignItems:`center`,display:`flex`, border:`2px solid #8D5F8C`, borderRadius:10, backgroundColor:`#DDC3C3`}}
        onClick={() => changeTheme(2)}>
            <h2>ФУНКЦІЇ</h2>
        </div>
    </div>
    </>
  )
}

export default PickTheme
