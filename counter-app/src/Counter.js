import React, { useEffect, useRef, useState } from 'react'

function Counter() {

    const [time, setTime] = useState(0);
    const [isActive, setActive] = useState(false);
    const [isPause, setPause] = useState(false)
    const intervalRef = useRef(null);
    const handleInput = (event)=>{
        setTime(parseInt(event.target.value* 60))
    }
    const formatTime = () => {
        const min = String(Math.floor(time / 60)).padStart(2, '0');
        const sec =String(time % 60).padStart(2, '0');
        return `${min}:${sec}`;
    }

    const handleStart = ()=> {
        setActive(true);
        setPause(false);
    }

    useEffect(() => {
        if(isActive && !isPause && time > 0){
         intervalRef.current = setInterval(()=> {
                setTime((prev) => prev-1);
            },1000)
        }
        else if (time===0) {
            clearInterval(intervalRef.current);
            setActive(false);
            alert("Time is up!");
        }
        return () => clearInterval(intervalRef.current);

    }, [isActive, isPause, time])
    const handlePause = ()=>{
        setPause(!isPause);
    }

    const handleReset =()=>{
        clearInterval(intervalRef.current);
        setTime(0);
        setActive(false);
        setPause(false);
    }

    return (
    <div className='countdown-timer'>
        <h1>Countdown Timer</h1>
        <div className='timer-display'>
            <input type='number' placeholder='Enter timer in minutes'onChange={handleInput}/>
            <div>{formatTime()}</div>
        </div>
        
        <div className='timer-controls'>
            <button onClick={handleStart} disabled={isActive && !isPause}>Start</button>
            <button onClick={handlePause} disabled={!isActive}>{isPause ? 'Resume' : 'Pause'}</button>
            <button onClick={handleReset}>Reset</button>
        </div>
    </div>
)
}
export default Counter;
