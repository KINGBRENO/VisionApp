import { ChatSidebar } from "../components/chat/ChatSidebar";
import { Fundo } from "../components/chat/Fundo";



function Conversa() {
    return (
        <div className="flex h-screen w-screen overflow-hidden">
            {/* Sidebar */}
            <ChatSidebar conversas={[]} loading={false} />

            {/* Área Principal */}
            <div className="flex flex-1 h-full justify-center">
                <Fundo />   
            </div>
        </div>
    )
}
export default Conversa
