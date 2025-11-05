import { useContext } from "react"
import { BioContext, useTempContext } from ".";

export const Services = () => {

    // create consumer using useContext
    // const { name, age } = useContext(BioContext);

    const { name, age } = useTempContext();

    return (<section style={{backgroundColor: 'gray'}}>
        <h1>(Services) Hello, my name {name} and I am {age} yrs old.</h1>
    </section>)
}