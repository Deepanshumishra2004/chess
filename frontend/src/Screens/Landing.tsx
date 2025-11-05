import { useNavigate } from "react-router";
import { ChessBoard } from "../components/ChessBoard";
import { Button } from "../components/Button";
import { Button2 } from "../components/Button2";

export const Landing =()=>{

    const navigiate = useNavigate();
    return <div className="w-screen h-screen flex justify-center">
        <div className="w-[25%] h-screen bg-gray-600">
            chat
        </div>
    
        <div className="flex flex-col justify-center items-center w-[50%] h-screen bg-amber-700 overflow-hidden">
            <p className="bg-green-400 mb-6 text-5xl font-serif  font-light ">chess.com</p>
            <div className="bg-blue-500 w-[80%] h[80%]">
                <ChessBoard/>
            </div>
        </div>

        <div className="w-[25%] h-screen bg-violet-400 flex flex-col items-center gap-4">
            <div className="text-4xl font-extrabold uppercase p-4 m-4">
                play chess online on the #1 Site!
            </div>
            <div className="flex flex-col w-[50%] justify-center gap-4">
                <Button onClick={()=>{navigiate("/game")}}>Play   With   Friends</Button>
                <Button2 onClick={()=>null}>Play With Computer</Button2>
            </div>
            <div className="w-[80%] h-screen mt-2 mb-6 bg-black text-amber-300">
                idk
            </div>
        </div>
    </div>
}