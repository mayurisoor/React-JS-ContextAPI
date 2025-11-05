import { useContext } from "react"
import { BioContext, useTempContext } from "."

export const About = () => {

    // const {name, age} = useContext(BioContext);
    const {name, age} = useTempContext();
    return <h1>(About) Hello, my name {name} and I am {age} yrs old.</h1>
}