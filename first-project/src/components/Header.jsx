import Button from './Button'
function Header(){
    return (
        <>
            <ul            
                className="navbar"
                id="nav"
            >
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
                <li>Project</li>
                <li>
                    <Button buttontext="login" classname="auth-btn"/>
                </li>
                <li>
                    <Button buttontext="signup"/>
                </li>
            </ul>
        </>
    )
}

export default Header;