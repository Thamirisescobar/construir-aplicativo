"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"
import type { Paciente, Sessao, Agendamento, AnamnesePsicopedagogica } from "./types"
import { PACIENTES_SEED, SESSOES_SEED, AGENDAMENTOS_SEED } from "./seed-data"

const STORAGE_KEY = "neuromod_clinica_v1"

interface ClinicaState {
  pacientes: Paciente[]
  sessoes: Sessao[]
  agendamentos: Agendamento[]
  anamnesses: AnamnesePsicopedagogica[]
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
  addAnamnese: (a: Omit<AnamnesePsicopedagogica, "id">) => string
  updateAnamnese: (id: string, a: Partial<AnamnesePsicopedagogica>) => void
  removeAnamnese: (id: string) => void
  getAnamnesePorPaciente: (pacienteId: string) => AnamnesePsicopedagogica | undefined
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
    anamnesses: [],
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
          anamnesses: [],
        })
      }
    } catch {
      setState({
        pacientes: PACIENTES_SEED,
        sessoes: SESSOES_SEED,
        agendamentos: AGENDAMENTOS_SEED,
        anamnesses: [],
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
        anamnesses: s.anamnesses.filter((x) => x.pacienteId !== id),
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
    addAnamnese: (a) => {
      const id = gerarId("an")
      setState((s) => ({
        ...s,
        anamnesses: [...s.anamnesses, { ...a, id }],
      }))
      return id
    },
    updateAnamnese: (id, a) =>
      setState((s) => ({
        ...s,
        anamnesses: s.anamnesses.map((x) =>
          x.id === id ? { ...x, ...a } : x,
        ),
      })),
    removeAnamnese: (id) =>
      setState((s) => ({
        ...s,
        anamnesses: s.anamnesses.filter((x) => x.id !== id),
      })),
    getAnamnesePorPaciente: (pacienteId) =>
      state.anamnesses.find((a) => a.pacienteId === pacienteId),
    resetDados: () =>
      setState({
        pacientes: PACIENTES_SEED,
        sessoes: SESSOES_SEED,
        agendamentos: AGENDAMENTOS_SEED,
        anamnesses: [],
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
