import { ValidadorCampo } from "./ValidadorCampo";
import { validarCPF } from "../utils/validacoes";

export class ValidadorCPF extends ValidadorCampo {
    constructor() {
        super("CPF inválido.");
    }

    protected regraValida(valor: string): boolean {
        return validarCPF(valor);
    }
}
