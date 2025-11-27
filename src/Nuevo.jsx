import "./Est_1.css"

function Nuevo(props) {
    return (
        <div className="padre">
            <h1>{props.titutlo}</h1>
            <h2>Hola {props.nombre}</h2>
            <p>HOLA MUNDO</p>
        </div>
    );
}
export default Nuevo;
