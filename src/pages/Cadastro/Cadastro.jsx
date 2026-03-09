import { useState } from "react";
import styles from "./index.module.css";
import { Link } from "react-router-dom";
import { FaUser, FaLock, FaEnvelope } from "react-icons/fa";
import Title from "../../components/Title";
import Video from "../../components/Video";
import InputLogin from "../../components/InputLogin";
import Botao from "../../components/Botao";
import Google from "../../components/Google";

const Cadastro = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setPassword] = useState("");

    return (
        <div className={styles.page}>
            <div className={styles.card}>
                <div className={styles.cardLeft}>
                    <Video src="/video/video.mp4" />
                </div>

                <div className={styles.cardRight}>
                    <Title titulo="CREATE A ACCOUNT"/>

                    <Link to="/cadastro" className={styles.registro}>
                        already have an account?<u> Login</u>
                    </Link>

                    <InputLogin
                        placeholder="Your name"
                        Icon={FaUser}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <InputLogin
                        placeholder="Email"
                        Icon={FaEnvelope}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <InputLogin
                        placeholder="Enter your passwrod"
                        Icon={FaLock}
                        type="password"
                        value={senha}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <Botao texto="Register" onClick={() => console.log(name, senha)} />
                    <Google/>
                </div>
            </div>
        </div>
    );
}

export default Cadastro;