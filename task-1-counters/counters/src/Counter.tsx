
import { useState } from 'react'

type CounterProps = {
    ???
}

function Counter(props: ???) {
    const [count, setCount] = useState<???>(props.initialValue)

    return (
        <button onClick={() => setCount(count + 1)}>
            {count}
        </button>
    )
}

export default Counter