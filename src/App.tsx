import { useState } from 'react';
import type { JSX } from 'react';
import TabStore from './Signals/TabStore';
import NightSky from './Components/NightSky';
import Card from './Components/Card';
import Page from './Components/Page';
import { tabs } from './Configs/Tabs';
import './styles.css';

function App() {
    const [isPortfolioOpen, setIsPortfolioOpen] = useState<boolean>(false);
    const [fadeOutBtn, setFadeOutBtn] = useState<boolean>(false);

    const cardElements: JSX.Element[] = [];
    tabs.forEach((tab, index) => {
        cardElements.push(<Card key={index} title={tab.title} image={tab.icon} onActivated={()=>TabStore().setTab(index)}/>)
    }) 
    

    return (
        <div className="bg-black vh-100 d-flex">
            <NightSky />
            
            {isPortfolioOpen ? 
                <div className="p-5 flex-grow-1 d-flex h-100 align-items-start flex-row">
                    <div className="card slide-in glass p-5 rounded-5 flex-shrink-0 h-100 d-flex align-items-center">
                        <h2 className="card-title text-white">Emerson Frasure</h2>
                    </div>

                    <div className="d-flex flex-grow-1 flex-column h-100 px-5 gap-5">
                        <div className="d-flex flex-wrap justify-content-between">
                            {cardElements}
                        </div>
                        <Page />
                    </div>
                </div>
                :
                <div className="d-flex flex-grow-1 justify-content-center align-items-center">
                    <button
                        className={`btn glass fw-bold fs-2 text-white rounded-circle d-flex justify-content-center align-items-center${fadeOutBtn ? ' fade-out' : ''}`}
                        style={{ width: '200px', height: '200px' }}
                        onClick={() => {
                            setFadeOutBtn(true);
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
