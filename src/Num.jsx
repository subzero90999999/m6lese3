import { useCounterStore } from "./store/store"


const Num = () => {
    const num = useCounterStore((state)=>state.count)
    return(
        <div>
            <h1>{num}</h1>
        </div>
    )
}
export default Num;