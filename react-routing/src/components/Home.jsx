import { Link } from "react-router-dom";

function Home(){
    return(
        <>
            this is home page
            <Link to="/about">go to about page</Link>
        </>
    )
}

export default Home;