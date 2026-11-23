import { ValidadorCampo } from "./ValidadorCampo";
import { validarSenha } from "../utils/validacoes";

export class ValidadorSenha extends ValidadorCampo {
    constructor() {
        super("A senha deve ter no mínimo 8 caracteres, incluindo letra maiúscula, minúscula, número e caractere especial.");
    }

    protected regraValida(valor: string): boolean {
        return validarSenha(valor);
    }
}
