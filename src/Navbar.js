const Navbar = () => {
    return ( 
        <nav className="navbar">
            <h1>Dojo blog</h1>
            <div className="links">
                 <a href="/">Home</a>
                 <a href="/create" style={{
                    backgroundColor :'#f1356d', 
                    color : "white" ,
                    borderRadius : '8px'
                 }}>New Blog</a>
            </div>
           
        </nav>
     );
}
 
export default Navbar;