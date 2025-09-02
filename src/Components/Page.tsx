import { useSignalState } from 'nun-signals';
import TabStore from '../Signals/TabStore';
import { tabs } from '../Configs/Tabs';

function Page() {
    const tab = TabStore().getTab();
    const value = useSignalState(tab);
    const currentTab = tabs[value];

    return (
        <>
            {value != -1 ? 
                <div className ="glass p-4 gap-3 rounded-5 d-flex flex-column flex-grow-1 fade-in">
                    <h1 className="text-white">{currentTab.title} + {value}</h1>
                    <div className="overflow-auto scrollbar">
                        <div className="text-white">{currentTab.description}</div>
                    </div>
                </div>
                :
                <div className ="glass foggy p-3 gap-3 rounded-5 d-flex justify-content-center align-items-center flex-grow-1 fade-in">
                    <p className="text-white">Select a tab...</p>
                </div>
            }
        </>
    )
}

export default Page