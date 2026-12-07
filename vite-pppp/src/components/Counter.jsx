import { useState } from 'react'

export default function Counter() {
    const [count, setCount] = useState(0)
    const [value, setValue] = useState(0)
    
    return (
        <div>
            <p>숫자: {count}</p>
            <button onClick={() => setCount(count + 1)}>+1</button>
            <button onClick={() => setCount(count - 1)}>-1</button>
            <button onClick={() => setCount(count * 2)}>*2</button>
            <button onClick={() => setCount(0)}>0으로</button>
            <input id="abc" type="number" onChange={function (e) {
                // console.log(e.target.value)
                setValue(e.target.value)
            }} />
            <button onClick={() => {
                // console.log(document.getElementById('abc'))
                console.log(document.getElementById('abc').value)
                // console.log(typeof document.getElementById('abc').value)
                // console.log(typeof Number(document.getElementById('abc').value))
                if (document.getElementById('abc').value == '') {
                    alert('입력하셈')
                    return
                }
                setCount(count + Number(value))
            }}>입력한거 +</button>
        </div>
    )
}