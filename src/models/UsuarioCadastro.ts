
import { validarEmail, validarCPF, validarSenha } from "../utils/validacoes";
import { ErroValidacao } from "../errors/ErroValidacao";

export class UsuarioCadastro {
    private nome: string;
    private email: string;
    private cpf: string;
    private senha: string;

    constructor(nome: string, email: string, cpf: string, senha: string) {
        this.nome = nome.trim();
        this.email = "";
        this.cpf = "";
        this.senha = senha;

        if (this.nome.length < 3) {
            throw new ErroValidacao("Nome deve ter pelo menos 3 caracteres.");
        }

        if (!validarSenha(senha)) {
            throw new ErroValidacao("A senha deve ter no mínimo 8 caracteres, incluindo letra maiúscula, minúscula, número e caractere especial.");
        }

        this.setEmail(email);
        this.setCpf(cpf);
    }

    setEmail(email: string) {
        if (!validarEmail(email)) {
            throw new ErroValidacao("E-mail inválido.");
        }

        this.email = email.trim().toLowerCase();
    }

    setCpf(cpf: string) {
        if (!validarCPF(cpf)) {
            throw new ErroValidacao("CPF inválido.");
        }

        this.cpf = cpf.replace(/\D/g, "");
    }

    get dadosParaCadastro() {
        return {
            nome: this.nome,
            email: this.email,
            cpf: this.cpf,
            senha: this.senha
        };
    }
}
