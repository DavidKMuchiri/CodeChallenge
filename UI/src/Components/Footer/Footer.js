import { Link } from 'react-router-dom';
import { PiCopyrightBold } from 'react-icons/pi';
import './Footer.css';

const Footer = ({someChallenges}) =>{

    // let challengeArray = ["Santa's presents", "Magic Wand", "isAnagram", 
    // "Colorful Spinner", "Lorem Ipsum1", "Lorem Ipsum2", "Lorem Ipsum3"];

    const challengeList = [...someChallenges].map((challenge, index) =>{
        return(
            <Link to={'/challenges'} className='pastChallengeLink' key={index}>
                {challenge.name}
            </Link>
        ) 
    })

    return(
        <div className='footerContainer'>
            <h1 className='footerHeading'>
                Join Us Today.
            </h1>
            <p className='footerLineBreak'></p>
            <div className='footerContent'>
                <div className='footerPastChallenges'>
                    <h2 className='footerContentHeading'>{someChallenges || someChallenges.length > 0 ? "Past Challenges" : "No Past Challenges"}</h2>
                    {challengeList}
                </div>
                <div className='footerAboutUsContainer'>
                <div className='footerAboutUs'>
                    <h2 className='footerContentHeading'>About Us</h2>
                    <p><Link to={'/about'}>Our Team</Link></p>

                </div>
                </div>
                <div className='footerContacts'>
                    <h2 className='footerContentHeading'>
                        Reach Us
                    </h2>
                    <div className='footerWhatsappNumbers'>
                        <svg className='footerIcon' width="65" height="65" viewBox="0 0 65 65" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.765625 0.112678H40.7656V40.1127H0.765625V0.112678Z" fill="white"/>
                            <path d="M64.9392 32.1908C64.9392 49.9089 50.5758 64.2722 32.8577 64.2722C15.1396 64.2722 0.7763 49.9089 0.7763 32.1908C0.7763 14.4727 15.1396 0.109375 32.8577 0.109375C50.5758 0.109375 64.9392 14.4727 64.9392 32.1908Z" fill="#ED2C35"/>
                            <path d="M32.8577 0.109375C15.1408 0.109375 0.7763 14.4738 0.7763 32.1908C0.7763 49.9078 15.1408 64.2722 32.8577 64.2722C50.5747 64.2722 64.9392 49.9078 64.9392 32.1908C64.9392 14.4738 50.5747 0.109375 32.8577 0.109375ZM42.0678 47.769C32.2188 52.2711 16.9346 22.5584 26.5618 17.5376L29.3769 16.1501L34.0447 25.2639L31.259 26.6354C28.3316 28.2047 34.427 40.1096 37.4213 38.6579L40.1803 37.3078L44.8856 46.3895L42.0678 47.769Z" fill="white"/>
                        </svg>
                        <ul>
                            <li>+254 715 054 079</li>
                            <li>+254 709 876 543</li>
                        </ul>
                    </div>

                <div className='footerEmail'>
                    <svg className='footerIcon' width="76" height="76" viewBox="0 0 76 76" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.5 0.078125H75.9857V75.5638H0.5V0.078125Z" fill="white"/>
                        <path d="M57.1143 43.4893C57.1143 53.9117 48.6653 62.3607 38.2429 62.3607C27.8205 62.3607 19.3714 53.9117 19.3714 43.4893C19.3714 33.0669 27.8205 24.6178 38.2429 24.6178C48.6653 24.6178 57.1143 33.0669 57.1143 43.4893Z" fill="#ED2C35"/>
                        <path d="M42.8358 39.554C42.8358 41.6713 42.1194 44.4437 41.0072 46.6172C38.3097 51.9106 32.8184 51.8759 32.8184 46.2429C32.8184 44.1416 33.5403 41.4334 34.6551 39.3454C37.3847 34.199 42.8358 35.0037 42.8358 39.554ZM70.3243 43.4893C70.3243 61.2062 55.9598 75.5707 38.2429 75.5707C20.5259 75.5707 6.16143 61.2062 6.16143 43.4893C6.16143 25.7723 20.5259 11.4078 38.2429 11.4078C55.9598 11.4078 70.3243 25.7723 70.3243 43.4893ZM56.957 40.2972C56.957 31.6191 49.9232 25.3232 40.2319 25.3232C26.9529 25.3232 19.5287 33.7419 19.5287 44.2325C19.5287 54.0494 26.1241 61.6554 38.307 61.6554C45.0441 61.6554 49.3323 59.7145 52.0004 58.212L50.1638 55.5626C47.4315 57.1479 44.1458 58.5996 38.7856 58.5996C29.6183 58.5996 23.4587 52.7207 23.4587 43.9678C23.4587 28.6917 40.5714 25.9006 48.0919 30.4107C55.107 34.8006 54.8397 45.3233 49.6478 49.3468C46.8835 51.5551 43.7689 51.4829 44.7794 47.3257C44.7794 47.3257 48.0197 35.3246 48.3993 34.0253H44.7527L44.0282 36.5704C43.285 34.4717 41.5071 33.1083 38.9192 33.1083C33.5242 33.1083 28.9687 38.9631 28.9687 45.8954C28.9687 50.5205 31.4095 53.3917 35.3315 53.3917C38.7615 53.3917 40.5447 51.4508 41.6515 49.7211C40.8495 57.4688 56.957 53.8837 56.957 40.2972Z" fill="white"/>
                    </svg>

                        <ul>
                            <li>            
                                <a  href="mailto:codechallenge48@gmail.com" rel='noopener noreferrer' target='_blank'>codechallenge48@gmail.com</a>
                            </li>
                        </ul>
                 </div>
                </div>
            </div>
            <p className='footerCopyright'>
                <b><PiCopyrightBold className='footerCopyrightIcon'/></b>
                <b>{new Date().getFullYear()} CODE CHALLENGE</b>
            </p>
        </div>
    )
}

export default Footer;