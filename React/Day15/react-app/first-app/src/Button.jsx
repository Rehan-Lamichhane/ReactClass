
import "./Button.css"
function Button(props){
    const {text="Default Value"} = props;
    return(
        <>
            <button>{text}</button>
        </>
    )
}
export default Button