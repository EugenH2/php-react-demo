import { useContext } from "react"
import { ModalContext } from "../../Contexts/modalContext";
import "../../../css/styles/Header.css";

import HeaderMenu from "./HeaderMenu";
import MobileMenu from "./MobileMenu";

//<div className='header'>
function Header() {
    const { showMobileMenu, setShowMobileMenu } = useContext(ModalContext);

    function handleClickMobileBtn() {
        setShowMobileMenu(!showMobileMenu);
    }

    return (
        <>
            <header id="main-header">
                <div>

                    <div id="nav-roof"><h1><span>php-react</span> <span id="nav-roof-split">&nbsp;|&nbsp;</span> <span>demo</span></h1></div>

                    <div className="nav-base">
                        <div className="nav-union">
                            <button onClick={handleClickMobileBtn} id="mobile-menu-btn">
                                <span></span>
                                <span></span>
                                <span></span>
                            </button>
                            <nav>
                                <HeaderMenu />
                            </nav>
                        </div>
                        <div id="div-logo-name"><a id="logo-name" href="/">php-react-demo</a></div>
                    </div>

                </div>
            </header>

            {showMobileMenu && <MobileMenu />}
        </>
    );
}

export default Header;