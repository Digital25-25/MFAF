import { useEffect, useRef } from "react";

function useIntersection(){
    const elementRef = useRef(null);

    useEffect(() => {
        const element  = elementRef.current;
        if(!element) return;
        
        function callback(entries){
            entries.forEach(entry => {
                if(entry.isIntersecting){
                    observer.unobserve(entry.target)
                    entry.target.classList.add('reveal');
                }
            })
        }
        const observer = new IntersectionObserver(callback, {
            threshold: 0.1
        })
        observer.observe(element)
        
        return () => observer.disconnect();
    }, [])
    return elementRef;
}
export default useIntersection;