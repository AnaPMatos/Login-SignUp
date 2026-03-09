import { useState } from "react";
import styles from "./index.module.css";
import { Link } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";
import Title from "../../components/Title";
import InputLogin from "../../components/InputLogin";
import Botao from "../../components/Botao";
import Video from "../../components/Video";
import Google from "../../components/Google";

const Login = () => {
  const [username, setUsername] = useState("");
  const [senha, setSenha] = useState("");

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.cardLeft}>
          <Video src="/video/video.mp4" />
        </div>

        <div className={styles.cardRight}>

          <Title titulo="LOGIN" />
          
            <Link to="/cadastro" className={styles.registro}>
              Don't have an account?<u> Sign up</u>
            </Link>
      

          <InputLogin
            placeholder="User"
            Icon={FaUser}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <InputLogin
            placeholder="Password"
            Icon={FaLock}
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
          <Botao texto="Access" onClick={() => console.log(username, senha)} />
          <Google />
        </div>
      </div>
    </div>

  );
};

export default Login;