import { SQUARES, type Color, type PieceSymbol, type Square } from "chess.js";
import chessBoard from "../assets/chess_board.jpeg";
import { useState } from "react";


export const  ChessBoard=({board,socket}:{
    board:({
        square: Square;
        type: PieceSymbol;
        color: Color;
} | null)[][]
socket:WebSocket;
})=>{

    const [from ,setFrom]=useState(null);
    const [to ,setTo]=useState(null);

    return <div className="text-white-200">
        {board.map((row, i)=>{
            return <div key={i} className="flex">
                {row.map((square, j)=>{
                    return <div key={j} className={`w-16 h-16 ${(i+j)%2==0 ? "bg-green-500 rounded" : "bg-green-300 rounded"}`}>
                        <div className="w-full h-full flex justify-center items-center">
                            <div className="flex justify-center h-full items-center text-red-600 font-extrabold uppercase">
                                {square ? square.type : ""}
                            </div>
                        </div>
                    </div>
                })}
            </div>
        })}
    </div>
}