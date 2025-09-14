import { useNavigate, Link } from "react-router-dom"
import { useEffect, useState } from "react"

export const Home = () => {
    const navigate = useNavigate()

    const [tarefa, setTarefa] = useState<string>("")
    const [tarefas, setTarefas] = useState<string[]>([])

    useEffect(() => {
        try {
            const salvo = localStorage.getItem("tarefas_home")
            if (salvo) {
                const lista = JSON.parse(salvo)
                if (Array.isArray(lista)) setTarefas(lista)
            }
        } catch (e) {
            console.error("Falha ao carregar tarefas do localStorage", e)
        }
    }, [])

    useEffect(() => {
        try {
            localStorage.setItem("tarefas_home", JSON.stringify(tarefas))
        } catch (e) {
            console.error("Falha ao salvar tarefas no localStorage", e)
        }
    }, [tarefas])

    const adicionarTarefa = () => {
        const texto = tarefa.trim()
        if (!texto) return
        setTarefas(prev => [...prev, texto])
        setTarefa("")
    }

    const onEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") adicionarTarefa()
    }

    return (
        <>
            <h1>Pagina HOME</h1>
            <div className="my-3">
                <h2>Links úteis</h2>
                <ul>
                    <li><Link to="/sobre/10">Sobre 10</Link></li>
                    <li><Link to="/sobre/15">Sobre 15</Link></li>
                    <li><Link to="/usuarios">Usuários</Link></li>
                    <li><Link to="/produtos/Nascimento">Produtos (exemplo)</Link></li>
                </ul>
            </div>

            <hr />
            <div className="my-3">
                <h2>Exercício: Lista de Tarefas</h2>
                <div className="d-flex gap-2 mb-2">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Digite uma tarefa..."
                        value={tarefa}
                        onChange={(e) => setTarefa(e.target.value)}
                        onKeyDown={onEnter}
                    />
                    <button className="btn btn-primary" onClick={adicionarTarefa}>
                        Adicionar
                    </button>
                </div>
                <ul>
                    {tarefas.map((t, i) => (
                        <li key={i}>{t}</li>
                    ))}
                </ul>
            </div>

            <button
                className="btn btn-secondary"
                onClick={() => navigate('/produtos/Nascimento')}
            >
                Navegar
            </button>
        </>
    )
}
