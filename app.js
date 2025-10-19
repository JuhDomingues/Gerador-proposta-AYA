const { useState } = React;

// Dados dos pacotes AYA
const pacotesAYA = {
    aya1000: {
        nome: "AYA 1000",
        creditos: 1000,
        conversas: 100,
        valor: 212.47,
        custobeneficio: 2
    },
    aya5000: {
        nome: "AYA 5000",
        creditos: 5000,
        conversas: 500,
        valor: 1062.37,
        custobeneficio: 3
    },
    aya10000: {
        nome: "AYA 10000",
        creditos: 10000,
        conversas: 1000,
        valor: 2124.74,
        custobeneficio: 4
    },
    custom: {
        nome: "Custom",
        creditos: "Ilimitado",
        conversas: "Ilimitado",
        valor: 0,
        custobeneficio: 5
    }
};

// Tabela de precificação por volume de documentos
const tabelaDocumentos = {
    base: {
        nome: "Pacote Base",
        arquivos: "Até 500 arquivos / 1 GB",
        valor: 2500
    },
    intermediario: {
        nome: "Pacote Intermediário",
        arquivos: "Até 1.500 arquivos / 3 GB",
        valor: 4000
    },
    avancado: {
        nome: "Pacote Avançado",
        arquivos: "Até 3.000 arquivos / 6 GB",
        valor: 5500
    },
    personalizado: {
        nome: "Pacote Personalizado",
        arquivos: "Acima de 3.000 arquivos / 6 GB",
        valor: 0
    }
};

function App() {
    const [etapa, setEtapa] = useState('configuracao');
    const [proposta, setProposta] = useState({
        nomeCliente: '',
        segmento: '',
        tamanhoEquipe: '',
        pacoteAYA: 'aya5000',
        pacoteDocumentos: 'base',
        incluirSetup: true,
        incluirManutencao: true,
        valorManutencao: 800,
        observacoes: '',
        prazoSetup: '20 a 25 dias úteis'
    });

    const calcularSetup = () => {
        if (!proposta.incluirSetup) return 0;
        const baseSetup = 12000;
        const valorDocumentos = tabelaDocumentos[proposta.pacoteDocumentos].valor;
        return baseSetup + valorDocumentos;
    };

    const calcularMensal = () => {
        const valorPacote = pacotesAYA[proposta.pacoteAYA].valor;
        const valorManutencao = proposta.incluirManutencao ? proposta.valorManutencao : 0;
        return valorPacote + valorManutencao;
    };

    const gerarProposta = () => {
        if (!proposta.nomeCliente || !proposta.segmento) {
            alert('Por favor, preencha o nome do cliente e o segmento.');
            return;
        }
        setEtapa('proposta');
    };

    const exportarPDF = () => {
        window.print();
    };

    const voltarConfiguracao = () => {
        setEtapa('configuracao');
    };

    return (
        <div className="min-h-screen">
            {etapa === 'configuracao' ? (
                <ConfiguracaoProposta
                    proposta={proposta}
                    setProposta={setProposta}
                    gerarProposta={gerarProposta}
                    calcularSetup={calcularSetup}
                    calcularMensal={calcularMensal}
                />
            ) : (
                <PropostaVisual
                    proposta={proposta}
                    calcularSetup={calcularSetup}
                    calcularMensal={calcularMensal}
                    voltarConfiguracao={voltarConfiguracao}
                    exportarPDF={exportarPDF}
                />
            )}
        </div>
    );
}

function ConfiguracaoProposta({ proposta, setProposta, gerarProposta, calcularSetup, calcularMensal }) {
    const handleChange = (campo, valor) => {
        setProposta(prev => ({ ...prev, [campo]: valor }));
    };

    return (
        <div className="gradient-bg min-h-screen py-12 px-4">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold text-white mb-4">
                        Gerador de Propostas
                    </h1>
                    <p className="text-2xl text-blue-100">AYA by SEIDOR</p>
                </div>

                <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
                    <h2 className="text-3xl font-bold text-gray-800 mb-6">Configuração da Proposta</h2>

                    {/* Informações do Cliente */}
                    <div className="mb-8">
                        <h3 className="text-xl font-semibold text-gray-700 mb-4 flex items-center">
                            <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">1</span>
                            Informações do Cliente
                        </h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Nome do Cliente *
                                </label>
                                <input
                                    type="text"
                                    value={proposta.nomeCliente}
                                    onChange={(e) => handleChange('nomeCliente', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Ex: Empresa ABC Ltda"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Segmento *
                                </label>
                                <select
                                    value={proposta.segmento}
                                    onChange={(e) => handleChange('segmento', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="">Selecione...</option>
                                    <option value="Jurídico">Jurídico</option>
                                    <option value="Saúde">Saúde</option>
                                    <option value="Educação">Educação</option>
                                    <option value="Varejo">Varejo</option>
                                    <option value="Indústria">Indústria</option>
                                    <option value="Tecnologia">Tecnologia</option>
                                    <option value="Financeiro">Financeiro</option>
                                    <option value="Outro">Outro</option>
                                </select>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Tamanho da Equipe
                                </label>
                                <input
                                    type="text"
                                    value={proposta.tamanhoEquipe}
                                    onChange={(e) => handleChange('tamanhoEquipe', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Ex: 5 a 10 profissionais"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Pacote AYA */}
                    <div className="mb-8">
                        <h3 className="text-xl font-semibold text-gray-700 mb-4 flex items-center">
                            <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">2</span>
                            Pacote AYA
                        </h3>
                        <div className="grid md:grid-cols-4 gap-4">
                            {Object.entries(pacotesAYA).map(([key, pacote]) => (
                                <div
                                    key={key}
                                    onClick={() => handleChange('pacoteAYA', key)}
                                    className={`p-4 border-2 rounded-lg cursor-pointer hover-scale ${
                                        proposta.pacoteAYA === key
                                            ? 'border-blue-600 bg-blue-50'
                                            : 'border-gray-200 hover:border-blue-300'
                                    }`}
                                >
                                    <h4 className="font-bold text-lg mb-2 text-gray-800">{pacote.nome}</h4>
                                    <p className="text-sm text-gray-600 mb-1">
                                        {typeof pacote.creditos === 'number'
                                            ? `${pacote.creditos.toLocaleString('pt-BR')} créditos`
                                            : pacote.creditos
                                        }
                                    </p>
                                    <p className="text-sm text-gray-600 mb-2">
                                        {typeof pacote.conversas === 'number'
                                            ? `~${pacote.conversas} conversas`
                                            : pacote.conversas
                                        }
                                    </p>
                                    <p className="font-bold text-blue-600">
                                        {pacote.valor > 0
                                            ? `R$ ${pacote.valor.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}/mês`
                                            : 'Sob consulta'
                                        }
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Volume de Documentos */}
                    <div className="mb-8">
                        <h3 className="text-xl font-semibold text-gray-700 mb-4 flex items-center">
                            <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">3</span>
                            Volume de Documentos para Treinamento
                        </h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            {Object.entries(tabelaDocumentos).map(([key, pacote]) => (
                                <div
                                    key={key}
                                    onClick={() => handleChange('pacoteDocumentos', key)}
                                    className={`p-4 border-2 rounded-lg cursor-pointer hover-scale ${
                                        proposta.pacoteDocumentos === key
                                            ? 'border-blue-600 bg-blue-50'
                                            : 'border-gray-200 hover:border-blue-300'
                                    }`}
                                >
                                    <h4 className="font-bold text-lg mb-2 text-gray-800">{pacote.nome}</h4>
                                    <p className="text-sm text-gray-600 mb-2">{pacote.arquivos}</p>
                                    <p className="font-bold text-blue-600">
                                        {pacote.valor > 0
                                            ? `+ R$ ${pacote.valor.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`
                                            : 'Sob consulta'
                                        }
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Serviços Adicionais */}
                    <div className="mb-8">
                        <h3 className="text-xl font-semibold text-gray-700 mb-4 flex items-center">
                            <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">4</span>
                            Serviços Adicionais
                        </h3>
                        <div className="space-y-4">
                            <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                                <input
                                    type="checkbox"
                                    checked={proposta.incluirSetup}
                                    onChange={(e) => handleChange('incluirSetup', e.target.checked)}
                                    className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                                />
                                <span className="ml-3 text-gray-700 font-medium">
                                    Incluir Setup Inicial e Treinamento
                                </span>
                            </label>

                            <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                                <input
                                    type="checkbox"
                                    checked={proposta.incluirManutencao}
                                    onChange={(e) => handleChange('incluirManutencao', e.target.checked)}
                                    className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                                />
                                <span className="ml-3 text-gray-700 font-medium">
                                    Incluir Manutenção e Suporte Mensal
                                </span>
                            </label>

                            {proposta.incluirManutencao && (
                                <div className="ml-8">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Valor Manutenção Mensal (R$)
                                    </label>
                                    <input
                                        type="number"
                                        value={proposta.valorManutencao}
                                        onChange={(e) => handleChange('valorManutencao', parseFloat(e.target.value))}
                                        className="w-48 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Observações */}
                    <div className="mb-8">
                        <h3 className="text-xl font-semibold text-gray-700 mb-4 flex items-center">
                            <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">5</span>
                            Observações Adicionais
                        </h3>
                        <textarea
                            value={proposta.observacoes}
                            onChange={(e) => handleChange('observacoes', e.target.value)}
                            rows={4}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Adicione informações específicas ou requisitos especiais do cliente..."
                        />
                    </div>

                    {/* Resumo de Valores */}
                    <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-lg mb-8">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">Resumo de Investimento</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            {proposta.incluirSetup && (
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">Investimento Inicial (Setup)</p>
                                    <p className="text-3xl font-bold text-blue-600">
                                        R$ {calcularSetup().toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                                    </p>
                                </div>
                            )}
                            <div>
                                <p className="text-sm text-gray-600 mb-1">Investimento Mensal</p>
                                <p className="text-3xl font-bold text-blue-600">
                                    R$ {calcularMensal().toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Botão Gerar Proposta */}
                    <button
                        onClick={gerarProposta}
                        className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-cyan-600 transition-all shadow-lg hover:shadow-xl"
                    >
                        Gerar Proposta Completa
                    </button>
                </div>
            </div>
        </div>
    );
}

function PropostaVisual({ proposta, calcularSetup, calcularMensal, voltarConfiguracao, exportarPDF }) {
    const pacote = pacotesAYA[proposta.pacoteAYA];
    const volumeDocs = tabelaDocumentos[proposta.pacoteDocumentos];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Barra de Ações - Não imprime */}
            <div className="no-print bg-white shadow-md sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                    <button
                        onClick={voltarConfiguracao}
                        className="flex items-center text-blue-600 hover:text-blue-700 font-medium"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Voltar para Configuração
                    </button>
                    <button
                        onClick={exportarPDF}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-medium flex items-center"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Exportar PDF
                    </button>
                </div>
            </div>

            {/* Capa da Proposta */}
            <div className="print-page gradient-bg min-h-screen flex items-center justify-center p-8">
                <div className="text-center text-white">
                    <div className="mb-12">
                        <h1 className="text-7xl font-bold mb-4" style={{letterSpacing: '0.1em'}}>
                            SEIDOR
                        </h1>
                        <p className="text-2xl font-light">Human focused • Technology experts</p>
                    </div>

                    <div className="my-16">
                        <div className="inline-block bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-12 border border-white border-opacity-20">
                            <h2 className="text-5xl font-bold mb-6">
                                Proposta de Orçamento
                            </h2>
                            <p className="text-3xl font-light mb-4">
                                Criação de Agente de IA
                            </p>
                            <p className="text-xl font-light">
                                Segmento: {proposta.segmento}
                            </p>
                        </div>
                    </div>

                    <div className="mt-16">
                        <p className="text-3xl font-bold mb-2">{proposta.nomeCliente}</p>
                        <p className="text-xl font-light">
                            {new Date().toLocaleDateString('pt-BR', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </p>
                    </div>
                </div>
            </div>

            {/* Página 2: Sobre a AYA */}
            <div className="print-page bg-white min-h-screen p-12">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-8">
                        <h2 className="text-5xl font-bold text-gray-800 mb-2">AYA</h2>
                        <p className="text-xl text-blue-600">by SEIDOR</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl">
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">
                                Plataforma de Agentes de IA
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                                A AYA é a plataforma de agentes de IA conectados da Seidor.
                                Ela permite criar agentes inteligentes capazes de compreender,
                                agir e colaborar entre si, integrando fluxos de processos com
                                sistemas corporativos como ERP, CRM, RH e soluções fiscais.
                            </p>
                        </div>

                        <div className="bg-gradient-to-br from-blue-600 to-cyan-500 p-8 rounded-2xl text-white">
                            <h3 className="text-2xl font-bold mb-4">
                                Seidor AI Platform
                            </h3>
                            <p className="leading-relaxed">
                                Ecossistema que concentra todas as aplicações de Inteligência
                                Artificial da Seidor. Aqui, você pode desenvolver novas aplicações
                                de IA, integrar modelos generativos e potencializar soluções com
                                toda a inteligência dos agentes.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white border-l-4 border-blue-600 p-6 rounded-lg shadow-md">
                            <h4 className="text-xl font-bold text-gray-800 mb-3">🤖 Agentes Inteligentes</h4>
                            <p className="text-gray-700">
                                Criação de chatbot para atendimento, vendas, suporte e assistência interna
                                personalizada e integrada com as melhores e maiores AI's do mercado.
                                Além da capacidade de executar tarefas sistêmicas com integração via API
                                com qualquer ferramenta e execução de RPA.
                            </p>
                        </div>

                        <div className="bg-white border-l-4 border-cyan-500 p-6 rounded-lg shadow-md">
                            <h4 className="text-xl font-bold text-gray-800 mb-3">🔧 AI as a Service</h4>
                            <p className="text-gray-700">
                                Disponibilização da AYA via API para tornar qualquer sistema ou plataforma
                                em uma solução com inteligência artificial e transformar uma funcionalidade,
                                produto, atividade ou processo de uma forma rápida e simples.
                            </p>
                        </div>

                        <div className="bg-white border-l-4 border-blue-400 p-6 rounded-lg shadow-md">
                            <h4 className="text-xl font-bold text-gray-800 mb-3">🔗 Integrações</h4>
                            <p className="text-gray-700">
                                Estrutura para criação de novas soluções integradas em AI's do mercado e
                                com práticas de integração, segurança, personalização de dados e engenharia
                                de prompt. Totalmente compatível com SAP Business One e outros ERPs.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Página 3: Escopo do Projeto */}
            <div className="print-page bg-white min-h-screen p-12">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl font-bold text-gray-800 mb-8">Escopo do Projeto</h2>

                    <div className="mb-12">
                        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-6 rounded-lg mb-6">
                            <h3 className="text-2xl font-bold mb-2">Objetivo</h3>
                            <p className="text-lg">
                                Desenvolvimento de um agente de IA personalizado para o segmento de {proposta.segmento},
                                treinado com a base documental interna da empresa, para auxiliar na rotina
                                operacional e estratégica.
                            </p>
                        </div>

                        {proposta.tamanhoEquipe && (
                            <div className="bg-blue-50 p-6 rounded-lg">
                                <h4 className="font-bold text-gray-800 mb-2">Tamanho da Equipe</h4>
                                <p className="text-gray-700">{proposta.tamanhoEquipe}</p>
                            </div>
                        )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-12">
                        {[
                            { num: 1, title: "Levantamento de Necessidades", desc: "Definição de fluxos de uso e identificação dos principais casos de uso" },
                            { num: 2, title: "Treinamento da IA", desc: `Com documentos fornecidos (${volumeDocs.arquivos})` },
                            { num: 3, title: "Criação de Prompt Base", desc: "Estrutura conversacional para consultas específicas do segmento" },
                            { num: 4, title: "Configuração do Agente", desc: "Setup na plataforma AYA com regras de segurança e níveis de acesso" },
                            { num: 5, title: "Treinamento da Equipe", desc: "Capacitação para uso prático e efetivo do agente de IA" },
                            { num: 6, title: "Monitoramento e Ajustes", desc: "Acompanhamento inicial de performance e refinamento" }
                        ].map(item => (
                            <div key={item.num} className="bg-white border border-gray-200 p-6 rounded-lg card-shadow">
                                <div className="flex items-start">
                                    <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center mr-4 flex-shrink-0">
                                        {item.num}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-800 mb-2">{item.title}</h4>
                                        <p className="text-gray-600 text-sm">{item.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {proposta.observacoes && (
                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg">
                            <h4 className="font-bold text-gray-800 mb-2">📌 Observações Específicas</h4>
                            <p className="text-gray-700 whitespace-pre-line">{proposta.observacoes}</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Página 4: Investimento */}
            <div className="print-page bg-white min-h-screen p-12">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl font-bold text-gray-800 mb-8">Investimento</h2>

                    {/* Pacote AYA Selecionado */}
                    <div className="mb-12">
                        <h3 className="text-2xl font-bold text-gray-700 mb-6">Pacote Selecionado</h3>
                        <div className="bg-gradient-to-br from-blue-600 to-cyan-500 text-white p-8 rounded-2xl card-shadow">
                            <h4 className="text-3xl font-bold mb-4">{pacote.nome}</h4>
                            <div className="grid md:grid-cols-3 gap-6">
                                <div>
                                    <p className="text-blue-100 text-sm mb-1">Créditos</p>
                                    <p className="text-2xl font-bold">
                                        {typeof pacote.creditos === 'number'
                                            ? pacote.creditos.toLocaleString('pt-BR')
                                            : pacote.creditos
                                        }
                                    </p>
                                </div>
                                <div>
                                    <p className="text-blue-100 text-sm mb-1">Conversas Estimadas/Mês</p>
                                    <p className="text-2xl font-bold">
                                        {typeof pacote.conversas === 'number'
                                            ? `~${pacote.conversas}`
                                            : pacote.conversas
                                        }
                                    </p>
                                </div>
                                <div>
                                    <p className="text-blue-100 text-sm mb-1">Valor Mensal</p>
                                    <p className="text-2xl font-bold">
                                        {pacote.valor > 0
                                            ? `R$ ${pacote.valor.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`
                                            : 'Sob consulta'
                                        }
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-4 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                            <p className="text-sm text-gray-700">
                                <strong>Nota:</strong> O número de conversas representa uma média estimada,
                                calculada com base em cenários típicos de uso. Essa quantidade pode variar
                                conforme o comportamento real dos usuários.
                            </p>
                        </div>
                    </div>

                    {/* Setup Inicial */}
                    {proposta.incluirSetup && (
                        <div className="mb-12">
                            <h3 className="text-2xl font-bold text-gray-700 mb-6">Investimento Inicial (Setup + Treinamento)</h3>
                            <div className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden">
                                <table className="w-full">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Etapa</th>
                                            <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">Valor</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        <tr>
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-gray-800">Onboarding Estratégico</div>
                                                <div className="text-sm text-gray-600">Definição de objetivos e estrutura conversacional</div>
                                            </td>
                                            <td className="px-6 py-4 text-right text-gray-700">Incluso</td>
                                        </tr>
                                        <tr>
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-gray-800">Treinamento do Agente</div>
                                                <div className="text-sm text-gray-600">{volumeDocs.nome} - {volumeDocs.arquivos}</div>
                                            </td>
                                            <td className="px-6 py-4 text-right font-semibold text-gray-800">
                                                {volumeDocs.valor > 0
                                                    ? `R$ ${volumeDocs.valor.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`
                                                    : 'Sob consulta'
                                                }
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-gray-800">Configuração Técnica</div>
                                                <div className="text-sm text-gray-600">Setup da plataforma + integração com canais</div>
                                            </td>
                                            <td className="px-6 py-4 text-right text-gray-700">Incluso</td>
                                        </tr>
                                        <tr>
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-gray-800">Testes e Ajustes</div>
                                                <div className="text-sm text-gray-600">Sessões de validação + refinamento</div>
                                            </td>
                                            <td className="px-6 py-4 text-right text-gray-700">Incluso</td>
                                        </tr>
                                        <tr className="bg-blue-50">
                                            <td className="px-6 py-4 font-bold text-gray-800">TOTAL SETUP</td>
                                            <td className="px-6 py-4 text-right">
                                                <span className="text-2xl font-bold text-blue-600">
                                                    R$ {calcularSetup().toLocaleString('pt-BR', {minimumFractionDigits: 2})}
                                                </span>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* Custo Operacional Mensal */}
                    <div className="mb-12">
                        <h3 className="text-2xl font-bold text-gray-700 mb-6">Custo Operacional Mensal</h3>
                        <div className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Item</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Descrição</th>
                                        <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">Valor</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    <tr>
                                        <td className="px-6 py-4 font-medium text-gray-800">
                                            Créditos AYA {pacote.nome}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 text-sm">
                                            {typeof pacote.conversas === 'number'
                                                ? `Pacote com média de ${pacote.conversas} conversas/mês`
                                                : 'Uso ilimitado'
                                            }
                                        </td>
                                        <td className="px-6 py-4 text-right font-semibold text-gray-800">
                                            {pacote.valor > 0
                                                ? `R$ ${pacote.valor.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`
                                                : 'Sob consulta'
                                            }
                                        </td>
                                    </tr>
                                    {proposta.incluirManutencao && (
                                        <tr>
                                            <td className="px-6 py-4 font-medium text-gray-800">
                                                Manutenção e Suporte
                                            </td>
                                            <td className="px-6 py-4 text-gray-600 text-sm">
                                                Monitoramento, atualizações e pequenos ajustes
                                            </td>
                                            <td className="px-6 py-4 text-right font-semibold text-gray-800">
                                                R$ {proposta.valorManutencao.toLocaleString('pt-BR', {minimumFractionDigits: 2})}
                                            </td>
                                        </tr>
                                    )}
                                    <tr className="bg-blue-50">
                                        <td className="px-6 py-4 font-bold text-gray-800" colSpan="2">
                                            TOTAL MENSAL
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <span className="text-2xl font-bold text-blue-600">
                                                R$ {calcularMensal().toLocaleString('pt-BR', {minimumFractionDigits: 2})}
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Resumo Final */}
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-8 rounded-2xl card-shadow">
                        <h3 className="text-2xl font-bold mb-6">Resumo do Investimento</h3>
                        <div className="grid md:grid-cols-2 gap-8">
                            {proposta.incluirSetup && (
                                <div>
                                    <p className="text-blue-100 mb-2">Investimento Inicial</p>
                                    <p className="text-4xl font-bold">
                                        R$ {calcularSetup().toLocaleString('pt-BR', {minimumFractionDigits: 2})}
                                    </p>
                                    <p className="text-sm text-blue-100 mt-2">
                                        Pagamento único (setup e treinamento)
                                    </p>
                                </div>
                            )}
                            <div>
                                <p className="text-blue-100 mb-2">Investimento Mensal</p>
                                <p className="text-4xl font-bold">
                                    R$ {calcularMensal().toLocaleString('pt-BR', {minimumFractionDigits: 2})}
                                </p>
                                <p className="text-sm text-blue-100 mt-2">
                                    Recorrente (plataforma + suporte)
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Página 5: Benefícios e Prazos */}
            <div className="print-page bg-white min-h-screen p-12">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl font-bold text-gray-800 mb-8">Benefícios e Cronograma</h2>

                    <div className="mb-12">
                        <h3 className="text-2xl font-bold text-gray-700 mb-6">Benefícios para a Organização</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            {[
                                { emoji: "⚡", title: "Agilidade", desc: "Redução significativa do tempo de pesquisa e resposta", color: "green" },
                                { emoji: "📚", title: "Organização Inteligente", desc: "Base de conhecimento estruturada e sempre acessível", color: "blue" },
                                { emoji: "🚀", title: "Escalabilidade", desc: "Crescimento sem necessidade de aumento proporcional de equipe", color: "purple" },
                                { emoji: "🎯", title: "Precisão", desc: "Respostas consistentes e baseadas na base de conhecimento interna", color: "orange" },
                                { emoji: "🤝", title: "Atendimento Ágil", desc: "Suporte rápido a clientes e colaboradores internos", color: "indigo" },
                                { emoji: "🕐", title: "Disponibilidade 24/7", desc: "Acesso à inteligência personalizada a qualquer momento", color: "teal" }
                            ].map((item, idx) => (
                                <div key={idx} className={`bg-gradient-to-br from-${item.color}-50 to-${item.color === 'green' ? 'emerald' : item.color === 'orange' ? 'amber' : item.color}-50 p-6 rounded-xl border-l-4 border-${item.color}-500`}>
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">{item.emoji}</span>
                                        <div>
                                            <h4 className="font-bold text-gray-800 mb-2">{item.title}</h4>
                                            <p className="text-gray-700 text-sm">{item.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mb-12">
                        <h3 className="text-2xl font-bold text-gray-700 mb-6">Cronograma de Implementação</h3>
                        <div className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden">
                            <table className="w-full">
                                <thead className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
                                    <tr>
                                        <th className="px-6 py-4 text-left font-semibold">Etapa</th>
                                        <th className="px-6 py-4 text-left font-semibold">Duração</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    <tr className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-gray-800">Levantamento e Estruturação</div>
                                            <div className="text-sm text-gray-600">Definição de requisitos e fluxos</div>
                                        </td>
                                        <td className="px-6 py-4 font-semibold text-blue-600">5 dias úteis</td>
                                    </tr>
                                    <tr className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-gray-800">Treinamento e Setup</div>
                                            <div className="text-sm text-gray-600">Processamento de dados e configuração</div>
                                        </td>
                                        <td className="px-6 py-4 font-semibold text-blue-600">10 a 15 dias úteis</td>
                                    </tr>
                                    <tr className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-gray-800">Testes e Ajustes</div>
                                            <div className="text-sm text-gray-600">Validação e refinamento</div>
                                        </td>
                                        <td className="px-6 py-4 font-semibold text-blue-600">5 dias úteis</td>
                                    </tr>
                                    <tr className="bg-blue-50">
                                        <td className="px-6 py-4 font-bold text-gray-800">TEMPO TOTAL ESTIMADO</td>
                                        <td className="px-6 py-4">
                                            <span className="text-xl font-bold text-blue-600">{proposta.prazoSetup}</span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white p-8 rounded-2xl">
                        <h3 className="text-2xl font-bold mb-4">Observações Importantes</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start">
                                <span className="mr-3 flex-shrink-0">•</span>
                                <span>O valor mensal poderá ser ajustado caso o volume de conversas ultrapasse o pacote contratado.</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-3 flex-shrink-0">•</span>
                                <span>Caso necessite de uso ilimitado, podemos migrar para o pacote Custom com precificação sob medida.</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-3 flex-shrink-0">•</span>
                                <span>Todo o conhecimento usado no treinamento permanecerá sigiloso, seguindo as normas da LGPD e compliance.</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-3 flex-shrink-0">•</span>
                                <span>Atualizações de base de conhecimento futuras podem ser contratadas sob demanda.</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Página Final: Contato */}
            <div className="print-page gradient-bg min-h-screen flex items-center justify-center p-12">
                <div className="text-center text-white max-w-4xl">
                    <h2 className="text-5xl font-bold mb-8">
                        Pronto para Transformar seu Negócio com IA?
                    </h2>

                    <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-12 border border-white border-opacity-20 mb-12">
                        <p className="text-2xl mb-8 font-light">
                            Entre em contato conosco para esclarecer dúvidas e iniciar sua jornada
                            com a Inteligência Artificial da SEIDOR.
                        </p>

                        <div className="space-y-4 text-xl">
                            <p>
                                <strong>Website:</strong> seidor.com
                            </p>
                            <p>
                                <strong>LinkedIn:</strong> /seidorbrasil
                            </p>
                            <p>
                                <strong>Instagram:</strong> @seidorbrasil
                            </p>
                        </div>
                    </div>

                    <div className="text-center">
                        <p className="text-3xl font-bold mb-2">SEIDOR</p>
                        <p className="text-xl font-light">Human focused • Technology experts</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Renderizar aplicação
ReactDOM.render(<App />, document.getElementById('root'));
