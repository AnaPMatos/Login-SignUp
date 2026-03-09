import styles from './index.module.css';

const Botao = (props) => {
  return (
    <button className={styles.botao} onClick={props.onClick}>
      {props.texto}
    </button>
  );
}

export default Botao;
