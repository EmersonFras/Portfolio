import { createSignal } from "nun-signals";

const tabOpen = createSignal(-1);

function setTabOpen(tab: number) {
    tabOpen.set(tab);
}

function getTabOpen() {
    return tabOpen;
}


export default function TabStore() {
    return {
        setTab: setTabOpen,
        getTab: getTabOpen
    }
}