import { useState, useEffect } from 'react'

const Timer = () => {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  const convertToString = (sec) => {
    const DAY_SECONDS = 24 * 60 * 60
    const HOUR_SECONDS = 60 * 60
    const MINUTE_SECONDS = 60

    const days = Math.floor(sec / DAY_SECONDS)
    const hours = Math.floor((sec % DAY_SECONDS) / HOUR_SECONDS)
    const minutes = Math.floor((sec % HOUR_SECONDS) / MINUTE_SECONDS)
    const seconds = sec % MINUTE_SECONDS

    return `${days} : ${hours.toString().padStart(2, '0')} : ${minutes.toString().padStart(2, '0')} : ${seconds.toString().padStart(2, '0')}`
  }

  useEffect(() => {
    let intervalId

    if (isRunning) {
      intervalId = setInterval(() => {
        setSeconds(prev => prev + 1)
      }, 1000)
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId)
      }
    }
  }, [isRunning])

  const handleReset = () => {
    setSeconds(0)
    setIsRunning(false)
  }

  const handleRun = () => {
    setIsRunning(!isRunning)
  }

  return (
    <div className="border border-black border-2 rounded-3 mx-auto mt-3 p-3"
      style={{ width: 'fit-content', backgroundColor: '#fff'  }}>
      <h1 className="text-center">TIMER</h1>
      <input
        className="form-control text-center fs-4 mb-3"
        value={convertToString(seconds)}
        readOnly
      />
      <div className="d-flex gap-2 justify-content-center">
        <button className='btn btn-danger' onClick={handleReset}>
          <i className='bi bi-arrow-counterclockwise'></i>&nbsp;Reset
        </button>
        <button className={`btn ${isRunning ? 'btn-warning' : 'btn-success'}`} onClick={handleRun}>
          <i className={`bi ${isRunning ? 'bi-pause' : 'bi-play'}`}></i>&nbsp;{isRunning ? 'Pause' : 'Run'}
        </button>
      </div>
    </div>
  )
}

export default Timer