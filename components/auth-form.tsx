'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'

export function AuthForm({ mode }: { mode: 'sign-in' | 'sign-up' }) {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const isSignUp = mode === 'sign-up'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    // Validação de campos
    if (isSignUp && !name.trim()) {
      setError('Por favor, preencha o nome')
      setLoading(false)
      return
    }

    if (!email.trim()) {
      setError('Por favor, preencha o e-mail')
      setLoading(false)
      return
    }

    if (!password.trim()) {
      setError('Por favor, preencha a senha')
      setLoading(false)
      return
    }

    if (password.length < 8) {
      setError('A senha deve ter no mínimo 8 caracteres')
      setLoading(false)
      return
    }

    try {
      const result = isSignUp
        ? await authClient.signUp.email({ email, password, name })
        : await authClient.signIn.email({ email, password })

      const { error } = result

      if (error) {
        setError(error.message ?? 'Algo deu errado')
        setLoading(false)
        return
      }

      router.push('/')
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro inesperado')
      setLoading(false)
    }
  }

  return (
    <main className="min-h-svh bg-background flex items-center justify-center px-4">
      <Card className="w-full max-w-sm p-6">
        {/* Logo e Nome da Clínica */}
        <div className="flex flex-col items-center justify-center gap-4 mb-8 pb-6 border-b border-border">
          <div className="relative w-24 h-24 flex-shrink-0">
            <Image 
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-8rscBw0D4MwsEywAY6j5lXQ0OYi9m8.jpeg"
              alt="Clínica Thamiris Escobar"
              width={90}
              height={90}
              quality={95}
              className="rounded-lg"
            />
          </div>
          <div className="flex flex-col text-center">
            <span className="text-sm font-bold leading-tight text-foreground font-serif">
              Clínica Thamiris Escobar
            </span>
            <span className="text-xs text-muted-foreground">Psicopedagogia Clínica</span>
          </div>
        </div>

        <div className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            {isSignUp ? 'Criar conta' : 'Bem-vindo(a)'}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {isSignUp
              ? 'Cadastre-se para começar'
              : 'Entre na sua conta para continuar'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isSignUp && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="name">Nome</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
              />
            </div>
          )}
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="password">Senha</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
            />
          </div>

          {error && (
            <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-md" role="alert">
              <p className="text-sm text-destructive font-medium">{error}</p>
            </div>
          )}

          <Button type="submit" disabled={loading} className="w-full">
            {loading
              ? 'Aguarde...'
              : isSignUp
                ? 'Criar conta'
                : 'Entrar'}
          </Button>
        </form>

        <p className="text-sm text-muted-foreground text-center mt-6">
          {isSignUp ? 'Já possui uma conta? ' : 'Não possui uma conta? '}
          <Link
            href={isSignUp ? '/sign-in' : '/sign-up'}
            className="text-foreground font-medium underline-offset-4 hover:underline"
          >
            {isSignUp ? 'Entrar' : 'Criar conta'}
          </Link>
        </p>
      </Card>
    </main>
  )
}
