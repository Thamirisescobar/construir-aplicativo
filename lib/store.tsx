"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"
import type { Paciente, Sessao, Agendamento } from "./types"
import { PACIENTES_SEED, SESSOES_SEED, AGENDAMENTOS_SEED } from "./seed-data"

const STORAGE_KEY = "neuromod_clinica_v1"

interface ClinicaState {
  pacientes: Paciente[]
  sessoes: Sessao[]
  agendamentos: Agendamento[]
}

interface ClinicaContextValue extends ClinicaState {
  carregado: boolean
  addPaciente: (p: Omit<Paciente, "id">) => string
  updatePaciente: (id: string, p: Partial<Paciente>) => void
  removePaciente: (id: string) => void
  addSessao: (s: Omit<Sessao, "id">) => void
  removeSessao: (id: string) => void
  addAgendamento: (a: Omit<Agendamento, "id">) => void
  updateAgendamento: (id: string, a: Partial<Agendamento>) => void
  removeAgendamento: (id: string) => void
  resetDados: () => void
}

const ClinicaContext = createContext<ClinicaContextValue | null>(null)

function gerarId(prefixo: string) {
  return `${prefixo}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
}

export function ClinicaProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ClinicaState>({
    pacientes: [],
    sessoes: [],
    agendamentos: [],
  })
  const [carregado, setCarregado] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        setState(JSON.parse(raw))
      } else {
        setState({
          pacientes: PACIENTES_SEED,
          sessoes: SESSOES_SEED,
          agendamentos: AGENDAMENTOS_SEED,
        })
      }
    } catch {
      setState({
        pacientes: PACIENTES_SEED,
        sessoes: SESSOES_SEED,
        agendamentos: AGENDAMENTOS_SEED,
      })
    }
    setCarregado(true)
  }, [])

  useEffect(() => {
    if (carregado) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    }
  }, [state, carregado])

  const value: ClinicaContextValue = {
    ...state,
    carregado,
    addPaciente: (p) => {
      const id = gerarId("p")
      setState((s) => ({ ...s, pacientes: [...s.pacientes, { ...p, id }] }))
      return id
    },
    updatePaciente: (id, p) =>
      setState((s) => ({
        ...s,
        pacientes: s.pacientes.map((x) => (x.id === id ? { ...x, ...p } : x)),
      })),
    removePaciente: (id) =>
      setState((s) => ({
        ...s,
        pacientes: s.pacientes.filter((x) => x.id !== id),
        sessoes: s.sessoes.filter((x) => x.pacienteId !== id),
        agendamentos: s.agendamentos.filter((x) => x.pacienteId !== id),
      })),
    addSessao: (sessao) =>
      setState((s) => ({
        ...s,
        sessoes: [...s.sessoes, { ...sessao, id: gerarId("s") }],
      })),
    removeSessao: (id) =>
      setState((s) => ({ ...s, sessoes: s.sessoes.filter((x) => x.id !== id) })),
    addAgendamento: (a) =>
      setState((s) => ({
        ...s,
        agendamentos: [...s.agendamentos, { ...a, id: gerarId("a") }],
      })),
    updateAgendamento: (id, a) =>
      setState((s) => ({
        ...s,
        agendamentos: s.agendamentos.map((x) =>
          x.id === id ? { ...x, ...a } : x,
        ),
      })),
    removeAgendamento: (id) =>
      setState((s) => ({
        ...s,
        agendamentos: s.agendamentos.filter((x) => x.id !== id),
      })),
    resetDados: () =>
      setState({
        pacientes: PACIENTES_SEED,
        sessoes: SESSOES_SEED,
        agendamentos: AGENDAMENTOS_SEED,
      }),
  }

  return (
    <ClinicaContext.Provider value={value}>{children}</ClinicaContext.Provider>
  )
}

export function useClinica() {
  const ctx = useContext(ClinicaContext)
  if (!ctx) throw new Error("useClinica deve ser usado dentro de ClinicaProvider")
  return ctx
}
