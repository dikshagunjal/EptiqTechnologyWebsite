import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'

const Counter = ({ value, duration = 2, suffix = "" }) => {
    const [displayValue, setDisplayValue] = useState(0)
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    // Extract numeric value (e.g., "500+" -> 500)
    const numericValue = parseInt(value.toString().replace(/[^0-9]/g, '')) || 0;
    const detectedSuffix = suffix || value.toString().replace(/[0-9]/g, '');

    useEffect(() => {
        if (isInView) {
            const controls = animate(0, numericValue, {
                duration: duration,
                onUpdate: (latest) => {
                    setDisplayValue(Math.round(latest))
                }
            })
            return () => controls.stop()
        }
    }, [isInView, numericValue, duration])

    return (
        <span ref={ref}>
            {displayValue}{detectedSuffix}
        </span>
    )
}

export default Counter
