import { useCounterStore } from "./store/store"

const Btn = () => {
    const incrementCount = useCounterStore(s => s.incrementCount)
    const decrementCount = useCounterStore(s => s.decrementCount)
    const resetCount = useCounterStore(s => s. resetCount)
    const haldPlus5Count = useCounterStore(s => s.haldPlus5Count)
    const haldMinus5Count = useCounterStore(s => s.haldMinus5Count)
    return (
        <div>
            <button onClick={()=>{
                incrementCount()
                }}>+</button>
            <button onClick={()=>{
                decrementCount()
                }}>-</button>
            <button onClick={()=>{
               resetCount()
                }}>reset</button>
                  <button onClick={()=>{
                haldPlus5Count()
                }}>+5</button>  
                 <button onClick={()=>{
                haldMinus5Count()
                }}>-5</button>
        </div>
    )
}
export default Btn;