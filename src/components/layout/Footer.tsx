import "../../assets/scss/components/_footer.scss";

function Footer() {
    return (
        <footer className='footer'>
            <div className='footer__container'>
                <div className='footer__brand'>Blogr</div>
                <div className='footer__links'>
                    <div className='footer__column'>
                        <div className='footer__title'>Product</div>
                        <ul>
                            <li>Overview</li>
                            <li>Pricing</li>
                            <li>Marketplace</li>
                            <li>Features</li>
                            <li>Integrations</li>
                        </ul>
                    </div>
                    <div className='footer__column'>
                        <div className='footer__title'>Company</div>
                        <ul>
                            <li>About</li>
                            <li>Team</li>
                            <li>Blog</li>
                            <li>Careers</li>
                        </ul>
                    </div>
                    <div className='footer__column'>
                        <div className='footer__title'>Connect</div>
                        <ul>
                            <li>Contact</li>
                            <li>Newsletter</li>
                            <li>LinkedIn</li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
