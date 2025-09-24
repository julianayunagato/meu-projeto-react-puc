import { useState } from "react";
import { auth, db } from "../services/firebaseConfig";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

function Cadastro() {
  // Estados para armazenar os valores dos inputs
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleCadastro = async (e) => {
    e.preventDefault();

    try {
      // 1. Criar usuário no Firebase Authentication
      const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
      const user = userCredential.user;

      // 2. Salvar dados adicionais no Firestore com UID
      await setDoc(doc(db, "usuarios", user.uid), {
        uid: user.uid,
        nome: nome,
        sobrenome: sobrenome,
        email: email,
        dataNascimento: dataNascimento,
      });

      setMensagem("✅ Usuário cadastrado com sucesso!");
    } catch (error) {
      console.error("Erro ao cadastrar:", error.message);
      setMensagem("❌ Erro: " + error.message);
    }
  };

  return (
    <div style={{ margin: "20px" }}>
      <h1>Cadastro</h1>
      <form onSubmit={handleCadastro}>
        <div>
          <label>Email:</label><br />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <div>
          <label>Senha:</label><br />
          <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required />
        </div>

        <div>
          <label>Nome:</label><br />
          <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} required />
        </div>

        <div>
          <label>Sobrenome:</label><br />
          <input type="text" value={sobrenome} onChange={(e) => setSobrenome(e.target.value)} required />
        </div>

        <div>
          <label>Data de Nascimento:</label><br />
          <input type="date" value={dataNascimento} onChange={(e) => setDataNascimento(e.target.value)} required />
        </div>

        <button type="submit" style={{ marginTop: "10px" }}>Cadastrar</button>
      </form>

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}

export default Cadastro;
