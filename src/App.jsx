import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
    const [length, setLength] = useState(8)
    const [password, setPassword] = useState("")
    const [numberAllowed, setNumberAllowed] = useState(false)
    const [characterAllowed, setCharacterAllowed] = useState(false)
    const passwordRef = useRef(null)

    const passwordGenerator = useCallback(() => {
        let pass = ""
        let str = "ABCDEFGHIJKLMNOPQRSTUVWZYZabcdefghijklmnopqrstuvwzyz"

        if (numberAllowed) str += "1234567890"
        if (characterAllowed) str += "!@#$%&*"

        for (let i = 1; i < length; i++) {
            let char = Math.floor(Math.random() * str.length + 1)
            pass += str.charAt(char)
        }
        setPassword(pass)
    }, [length, numberAllowed, characterAllowed, setPassword])

    const copybtn = useCallback(() => {
        passwordRef.current?.select()
        window.navigator.clipboard.writeText(password)
    }, [password])

    useEffect(() => passwordGenerator(), [length, numberAllowed, characterAllowed, passwordGenerator])
    

    return (
        <div className='flex justify-center items-center min-h-screen'>
            <div className="flex flex-col bg-gray-500 w-[50%]">
                <h1 className="font-bold text-2xl flex justify-center mt-5 text-orange-500">Password Generator</h1>
                <div className="flex gap-3 w-full mt-10 mx-4">
                    <input type="text" placeholder="Password" value={password} readOnly ref={passwordRef} className="password h-10 w-[80%] text-blue px-5 rounded-xl bg-orange-200" />

                    <button
                        className="copy flex justify-center items-center font-bold bg-blue-500 hover:bg-green-700 px-4 py-2 rounded-2xl cursor-pointer" onClick={copybtn}>Copy</button>
                </div>
                <div className="flex items-center gap-10 my-5 mx-4 w-full h-10">
                    <div>
                        <input type="range" className="range h-2 cursor-pointer" min="0" max="50" value={length} onChange={(e) => setLength(e.target.value)} />
                        <span className="rangeunit text-xl font-bold text-orange-500">Length: {length}</span>
                    </div>
                    <div>
                        <input type="checkbox" defaultValue={numberAllowed} onChange={() => setNumberAllowed((prev) => !prev)} className="h-4 w-4 number cursor-pointer" />
                        <span className="text-xl font-bold text-orange-500">Number</span>
                    </div>
                    <div>
                        <input type="checkbox" defaultValue={characterAllowed} onChange={() => setCharacterAllowed((prev) => !prev)} className="h-4 w-4 character cursor-pointer" />
                        <span className="text-xl font-bold text-orange-500">Character</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default App
