import { ErroValidacao } from "../errors/ErroValidacao";

export abstract class ValidadorCampo {
    private readonly mensagemErro: string;

    constructor(mensagemErro: string) {
        this.mensagemErro = mensagemErro;
    }

    protected abstract regraValida(valor: string): boolean;

    public validar(valor: string): void {
        if (!this.regraValida(valor)) {
            throw new ErroValidacao(this.mensagemErro);
        }
    }
}
