import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { consultarDashboard, type DadosDashboard } from "../services/api";
import "../styles/dashboard.css";

export function Dashboard() {
    const [dados, setDados] = useState<DadosDashboard | null>(null);
    const [erro, setErro] = useState("");

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            setErro("Faça login para consultar o painel.");
            return;
        }

        let ativo = true;

        consultarDashboard(token)
            .then((resultado) => {
                if (ativo) setDados(resultado);
            })
            .catch((erro) => {
                if (ativo) {
                    setErro(
                        erro instanceof Error
                            ? erro.message
                            : "Não foi possível carregar os dados do painel."
                    );
                }
            });

        return () => {
            ativo = false;
        };
    }, []);

    return (
        <div className="pagina-dashboard">
            <header className="dashboard-barra">
                <div className="dashboard-largura dashboard-barra-conteudo">
                    <Link to="/" aria-label="Originie — voltar ao site">
                        <img
                            src="/imagens/logo.png"
                            alt="Originie"
                            className="dashboard-logo"
                        />
                    </Link>

                    <nav aria-label="Navegação do administrador">
                        <Link to="/">Ver site</Link>
                        <Link to="/minha-conta">
                            <i className="bi bi-person-circle" aria-hidden="true"></i>
                            Minha conta
                        </Link>
                    </nav>
                </div>
            </header>

            <main className="dashboard-largura dashboard-conteudo">
                <div className="dashboard-introducao">
                    <div>
                        <h1>Painel administrativo</h1>
                        <p>Gerencie os clientes e acompanhe cada trabalho até a entrega.</p>
                    </div>

                    <Link
                        to="/painel/orcamentos/novo"
                        className="dashboard-botao"
                    >
                        <i className="bi bi-plus-lg" aria-hidden="true"></i>
                        Novo orçamento
                    </Link>
                </div>

                <nav className="dashboard-grade" aria-label="Áreas do painel">
                    {[
                        {
                            titulo: "Serviços",
                            descricao: "Organize o catálogo, os preços e as descrições.",
                            caminho: "/painel/servicos",
                            icone: "bi-camera-video",
                            quantidade: dados?.resumo.totalServicos
                        },
                        {
                            titulo: "Orçamentos",
                            descricao: "Consulte os pedidos e atualize o andamento.",
                            caminho: "/painel/orcamentos",
                            icone: "bi-file-earmark-text",
                            quantidade: dados?.resumo.totalOrcamentos
                        },
                        {
                            titulo: "Clientes",
                            descricao: "Cadastre clientes e mantenha os contatos atualizados.",
                            caminho: "/painel/clientes",
                            icone: "bi-people",
                            quantidade: dados?.resumo.totalClientes
                        },
                        {
                            titulo: "Projetos finalizados",
                            descricao: "Confira as entregas, os valores e as datas de conclusão.",
                            caminho: "/painel/projetos",
                            icone: "bi-check2-circle",
                            quantidade: dados?.resumo.projetosFinalizados
                        }
                    ].map(area => (
                        <Link
                            key={area.caminho}
                            to={area.caminho}
                            className="dashboard-cartao"
                        >
                            <span className="dashboard-cartao-topo">
                                <i
                                    className={`bi ${area.icone} dashboard-icone`}
                                    aria-hidden="true"
                                ></i>
                                <i
                                    className="bi bi-arrow-up-right dashboard-seta"
                                    aria-hidden="true"
                                ></i>
                            </span>

                            <h2>{area.titulo}</h2>
                            <strong className="dashboard-quantidade">
                                {area.quantidade ?? "—"}
                            </strong>
                            <p>{area.descricao}</p>
                        </Link>
                    ))}
                </nav>

                <div className="dashboard-resumo">
                    {erro ? (
                        <p role="alert">{erro}</p>
                    ) : !dados ? (
                        <p role="status">Carregando os dados do painel...</p>
                    ) : (
                        <div className="d-flex flex-wrap gap-4">
                            <p>
                                Serviços ativos:{" "}
                                <strong>{dados.resumo.servicosAtivos}</strong>
                            </p>

                            <p>
                                Orçamentos pendentes:{" "}
                                <strong>{dados.resumo.orcamentosPendentes}</strong>
                            </p>

                            <p>
                                Valor total dos projetos finalizados:{" "}
                                <strong>
                                    {Number(dados.resumo.faturamentoTotal).toLocaleString(
                                        "pt-BR",
                                        {
                                            style: "currency",
                                            currency: "BRL"
                                        }
                                    )}
                                </strong>
                            </p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}