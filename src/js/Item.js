import '../css/Item.css';

function Item(props) {

  return (

    <li className="item">

      {/* COMPLETAR */}
      <span
        className="check"
        onClick={props.onCompleted}
      >
        √
      </span>

      {/* TEXTO */}
      <p
        className={
          props.completed
          ? 'text completed'
          : 'text'
        }
      >
        {props.text}
      </p>

      {/* ELIMINAR */}
      <span
        className="delete"
        onClick={props.onDelete}
      >
        X
      </span>

    </li>

  );

}

export { Item };