const Home = () => {
    const clickHandle = (e) => {
        console.log("hii there",e);
    }
    const clickAgain = (name,e) => {
        console.log("hii" + name ,e.target);
    }
    return (  
        <div className="Home">
            <h1>HomePage</h1>
            <button onClick={(e)=> clickAgain('shaman',e)}>click again</button>
            <button onClick={clickHandle}>click me</button>
        </div>
    );
}
 
export default Home;