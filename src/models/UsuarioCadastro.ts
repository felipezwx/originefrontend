import { ErroValidacao } from "../errors/ErroValidacao";
import { criarValidadoresCadastro, type ValidadoresCadastro } from "./ValidadoresCadastro";

export class UsuarioCadastro {
    private nome: string;
    private email: string;
    private cpf: string;
    private senha: string;

    private readonly validadores: ValidadoresCadastro;

    constructor(
        nome: string,
        email: string,
        cpf: string,
        senha: string,
        validadores: ValidadoresCadastro = criarValidadoresCadastro()
    ) {
        this.validadores = validadores;

        this.nome = nome.trim();
        this.email = "";
        this.cpf = "";
        this.senha = senha;

        if (this.nome.length < 3) {
            throw new ErroValidacao(
                "Nome deve ter pelo menos 3 caracteres."
            );
        }

        this.validadores.senha.validar(senha);

        this.setEmail(email);
        this.setCpf(cpf);
    }

    setEmail(email: string): void {
        const emailNormalizado = email.trim().toLowerCase();

        this.validadores.email.validar(emailNormalizado);

        this.email = emailNormalizado;
    }

    setCpf(cpf: string): void {
        this.validadores.cpf.validar(cpf);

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
