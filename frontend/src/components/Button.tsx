export const Button=({onClick , children}:{onClick:()=>void, children : React.ReactNode})=>{
    return <div className="w-[100%] h-[100%]">
        <button onClick={onClick} className="w-[100%] bg-green-400 hover:bg-green-600 p-4 rounded text-black hover:text-white ">{children}</button>
    </div>
}