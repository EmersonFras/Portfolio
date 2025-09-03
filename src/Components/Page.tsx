import { useSignalState } from 'nun-signals';
import ScreenStore from '../Signals/ScreenStore';
import TabStore from '../Signals/TabStore';
import { tabs } from '../Configs/Tabs';

function Page() {
    const tab = TabStore().getTab();
    const value = useSignalState(tab);
    const screenHeight = useSignalState(ScreenStore().getHeight());
    const currentTab = tabs[value];

    return (
        <>
            {value != -1 ? 
                <div 
                    className={`glass foggy p-4 gap-3 rounded-5 d-flex flex-column flex-grow-1 fade-in`}
                    style={{ minWidth: 300}}    
                >
                    {screenHeight > 500 && <h1>{currentTab.title}</h1>}
                    <div className="overflow-auto scrollbar">
                        <div>{currentTab.description}</div>
                    </div>
                </div>
                :
                <div className ="glass foggy p-3 gap-3 rounded-5 d-flex justify-content-center align-items-center flex-grow-1 fade-in">
                    <p>Select a tab...</p>
                </div>
            }
        </>
    )
}

export default Page