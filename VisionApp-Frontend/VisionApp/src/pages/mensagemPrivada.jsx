import { useState, useEffect } from 'react'
import { ChatSidebar } from '../components/chat/ChatSidebar'
import { Fundo } from '../components/chat/Fundo'

function MensagemPrivada() {
    const [conversas, setConversas] = useState([])
    const [loading, setLoading] = useState(true)



    return (
        <div className="flex h-screen">
            {/* Sidebar */}
            {/* <ChatSidebar conversas={conversas} loading={loading} /> */}
            {/* </ChatSidebar> */}



        <div className="flex h-screen w-screen justify-center">
        <Fundo />
        </div>

        </div>
    
    )
}

export default MensagemPrivada