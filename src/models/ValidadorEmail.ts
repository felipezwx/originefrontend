import { ValidadorCampo } from "./ValidadorCampo";

export class ValidadorEmail extends ValidadorCampo {
    constructor() {
        super("E-mail inválido");
    }

    protected regraValida(valor: string): boolean {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(valor);
    }
}
