import { ValidadorCampo } from "./ValidadorCampo";
import { ValidadorEmail } from "./ValidadorEmail";
import { ValidadorCPF } from "./ValidadorCPF";
import { ValidadorSenha } from "./ValidadorSenha";

export interface ValidadoresCadastro {
    email: ValidadorCampo;
    cpf: ValidadorCampo;
    senha: ValidadorCampo;
}

export function criarValidadoresCadastro(): ValidadoresCadastro {
    return {
        email: new ValidadorEmail(),
        cpf: new ValidadorCPF(),
        senha: new ValidadorSenha()
    };
}
