import React from 'react'
import { useChatStore } from '../store/useChatStore.js'
import Sidebar from '../components/Sidebar.jsx';
import NoChatSelected from '../components/noChatSelected.jsx';
import ChatContainer from '../components/chatContainer.jsx';

const HomePage = () => {
    const { slectedUser } = useChatStore(); // also double-check spelling: "slectedUser" vs "selectedUser"

    return (
        <div className="h-screen bg-base-200 flex items-center justify-center px-4">
            <div className="bg-base-100 rounded-lg shadow-xl w-full max-w-6xl h-[calc(100vh-8rem)]">
                <div className="flex h-full rounded-lg overflow-hidden">
                    <Sidebar />
                    {!slectedUser ? <NoChatSelected /> : <ChatContainer />}
                </div>
            </div>
        </div>
    )
}

export default HomePage;
