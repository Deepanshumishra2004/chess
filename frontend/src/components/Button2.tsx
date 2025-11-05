export const Button2=({onClick , children}:{onClick:()=>void, children : React.ReactNode})=>{
    return <div className="w-[100%] h-[100%]">
        <button onClick={onClick} className="w-[100%] bg-gray-400 hover:bg-gray-700 p-4 rounded hover:text-amber-300 ">{children}</button>
    </div>
}