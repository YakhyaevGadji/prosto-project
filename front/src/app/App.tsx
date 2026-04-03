import {useState} from 'react'
import {Button} from "@/shared/ui/button.tsx";

function App() {
    const [count, setCount] = useState<number>(0)

    return (
        <>
            <h1 className="text-white">Hello world</h1>

            <Button className="bg-green">test</Button>
            <button onClick={() => setCount(count + 1)}>Click {count}</button>
        </>
    )
}

export default App
