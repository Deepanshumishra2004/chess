import { useEffect, useState } from "react"
import { Button } from "../components/Button"
import { ChessBoard } from "../components/ChessBoard"
import { useSocket } from "../hooks/useSocket"
import {Chess} from "chess.js"

// 
export const INIT_GAME ="init_game"
export const MOVE = "move"
export const GAME_OVER ="game_over"

export const Game=()=>{

    const socket = useSocket();
    const [chess, setChess]=useState(new Chess());
    const [board,setBoard]=useState(chess.board());
    const [started,setStarted]=useState(false);


    useEffect(()=>{
        if(!socket){
            return;
        }
        socket.onmessage=(event)=>{
            const message = JSON.parse(event.data);

            switch(message.type){
                case INIT_GAME:
                    setBoard(chess.board());
                    setStarted(true);
                    break;
                case MOVE:
                    const move = message.payload;
                    chess.move(move);
                    setBoard(chess.board());
                    console.log("Move made");
                    break;
                case GAME_OVER:
                    console.log("Game over");
                    break;
            }
        }
    },[socket]);

    if(!socket) return <div>connecting.....</div>

    return <div className="bg-black w-screen
     h-screen text-white overflow-hidden flex justify-center">
        <div className="w-[50%] h-screen bg-gray-600" >
            <div className="w-[100%] h-[100%] flex justify-center items-center">
                <div className="w-[70%] h-[60%]">
                    <p className=" text-4xl font-extrabold ">CHESS</p>
                    <div className="bg-green-950 flex justify-center pt-6 pb-6 m-2 rounded">
                    <ChessBoard chess={chess}  setBoard={setBoard}  socket={socket}  board={board}/>
                    </div>
                </div>
            </div>
            <div>
        </div>
        </div>
        <div className="w-[20%]  bg-neutral-900 flex justify-center items-center">
            JOIN :
            <div className="p-2 w-[50%]">
                {!started && <Button onClick={()=>{
                    socket.send(JSON.stringify({
                        type:INIT_GAME
                    }))
                }}>Play</Button>}
            </div>
        </div>

    </div>
}