import {useState, useEffect} from 'react'

export default function Timer() {
    const [seconds, setSeconds] = useState(0);
    useEffect(() => { 
        
        let id = setInterval(() => { //setInterval returns an id which can be used to clear the interval later
            setSeconds(prevSeconds => prevSeconds + 1);
        }, 1000);
        return () => {clearInterval(id);};
    }, []);

    return (
        <>
            <h2>Timer: {seconds}s</h2>
        </>
    )
}

//useEffect is used to perform side effects in functional components. It takes a function as an argument and runs it
// after the component renders. The second argument is an array of dependencies that tells React when to re-run the effect.
//  If the array is empty, the effect will only run once after the initial render.

//setTimeout(()=>{},1000) is similar to setInterval but only runs once after the specified time. It can be used to delay a function call.
