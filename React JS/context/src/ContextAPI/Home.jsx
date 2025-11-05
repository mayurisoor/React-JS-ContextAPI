import { useContext } from "react"
import { BioContext, useTempContext } from ".";

export const Home = () => {

    // create consumer using useContext
    // const {name, age} = useContext(BioContext);

    // custom hook(context)
    const {name, age} = useTempContext();
    return <h1>Hello, my name {name} and I am {age} yrs old.</h1>
}