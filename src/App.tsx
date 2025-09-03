import { useState } from 'react';
import { useSignalState } from 'nun-signals';
import type { JSX } from 'react';
import ScreenStore from './Signals/ScreenStore';
import TabStore from './Signals/TabStore';
import NightSky from './Components/NightSky';
import Card from './Components/Card';
import Page from './Components/Page';
import { tabs } from './Configs/Tabs';
import emerson from './Assets/linkedinpfp.jpeg';
import githubLogo from './Assets/github-logo.png';
import mailLogo from './Assets/mail.png';
import star from './Assets/star.png';
import './styles.css';

function App() {
    const [isPortfolioOpen, setIsPortfolioOpen] = useState<boolean>(true);
    const [fadeOutBtn, setFadeOutBtn] = useState<boolean>(false);
    const [fadeOutPortfolio, setFadeOutPortfolio] = useState<boolean>(false);
    const isSmallScreen = useSignalState(ScreenStore().isSmallScreen());

    

    const cardElements: JSX.Element[] = [];
    tabs.forEach((tab, index) => {
        cardElements.push(<Card key={index} title={tab.title} image={tab.icon} onActivated={()=>TabStore().setTab(index)}/>)
    }) 
    

    return (
        <div className="bg-black vh-100 d-flex">
            
            <div className="position-fixed top-0 start-0 w-100 h-100 overflow-hidden">
                <NightSky />
            </div>
            
            {isPortfolioOpen ? 
                <div 
                    className={`d-flex h-100 align-items-start flex-grow-1 ${!isSmallScreen ? 'flex-row p-4 ' : ' flex-column'} ${fadeOutPortfolio ? 'fade-out' : ''}`}
                >
                    {!isSmallScreen && <div 
                        className="card slide-in glass p-4 gap-2 rounded-5 h-100 d-flex align-items-center" 
                        style={{minWidth: 375, maxWidth: 450}}
                    >
                        <h2>Emerson Frasure</h2>
                        <img src={emerson} alt="A headshot of Emerson Frasure" className="rounded-5" style={{width: 200}} />
                        <p>Ohio State University - 2026</p>
                        <div className="d-flex">
                            <p>I am a dedicated developer focusing on producing highly performant systems. I've worked on front-end pages with <strong>90+ million DAU's</strong> improving user and developer experience. Along with this I have developed a multitude of personal projects containing a full stack of services.</p>
                        </div>
                        <div className="d-flex gap-5">
                            <a href="https://github.com/emersonfras" target="_blank" rel="noopener noreferrer">
                                <img src={githubLogo} alt="Github icon to go to Emerson's github" style={{ maxWidth: 32 }} />
                            </a>
                            <a href="mailto:emersonfrasure@gmail.com" target="_blank" rel="noopener noreferrer">
                                <img src={mailLogo} alt="Mail icon to email Emerson" style={{ maxWidth: 32 }} />
                            </a>
                            <img 
                                className="cursor-pointer"
                                alt="Star icon button to gaze at the night sky"
                                src={star} 
                                style={{ maxWidth: 32, cursor: 'pointer' }}
                                onClick={() => {
                                    setFadeOutPortfolio(true)
                                    setFadeOutBtn(false)
                                    setTimeout(() => setIsPortfolioOpen(false), 500);
                                }}
                            />
                        </div>
                    </div>}

                    <div className={`d-flex flex-grow-1 flex-column h-100 ${!isSmallScreen ? 'px-5 gap-5' : 'p-3 gap-3'}`}>
                        <div className="d-flex flex-wrap justify-content-between">
                            {cardElements}
                        </div>
                        <Page />
                        {isSmallScreen && <div 
                            className="d-flex gap-3 p-4 glass fade-in justify-content-between align-items-center">
                            <a href="https://github.com/emersonfras" target="_blank" rel="noopener noreferrer">
                                <img src={githubLogo} alt="Github icon to go to Emerson's github" style={{ maxWidth: 32 }} />
                            </a>
                            <a href="mailto:emersonfrasure@gmail.com" target="_blank" rel="noopener noreferrer">
                                <img src={mailLogo} alt="Mail icon to email Emerson" style={{ maxWidth: 32 }} />
                            </a>
                            <div>
                                <img
                                    className="cursor-pointer"
                                    alt="Star icon button to gaze at the night sky"
                                    src={star}
                                    style={{ maxWidth: 32, cursor: 'pointer' }}
                                    onClick={() => {
                                        setFadeOutPortfolio(true)
                                        setFadeOutBtn(false)
                                        setTimeout(() => setIsPortfolioOpen(false), 500);
                                    }}
                                />
                            </div>
                        </div>}
                    </div>
                </div>
                :
                <div className="d-flex flex-grow-1 justify-content-center align-items-center">
                    <button
                        className={`btn glass fw-bold fs-2 rounded-circle d-flex justify-content-center align-items-center${fadeOutBtn ? ' fade-out' : ' fade-in'}`}
                        style={{ width: '200px', height: '200px' }}
                        onClick={() => {
                            setFadeOutBtn(true);
                            setFadeOutPortfolio(false)
                            setTimeout(() => setIsPortfolioOpen(true), 100);
                        }}
                        disabled={fadeOutBtn}
                    >
                        <h2 style={{ width: '150px' }}>
                            Click To Explore
                        </h2>
                    </button>
                </div> 
            }
        </div>
    );
}

export default App
