"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Gift, Trash2, Users, Sparkles, Palette } from "lucide-react"

interface Participant {
  id: string
  name: string
}

interface Match {
  giver: string
  receiver: string
}

export default function SecretSantaPage() {
  const [participants, setParticipants] = useState<Participant[]>([])
  const [newName, setNewName] = useState("")
  const [matches, setMatches] = useState<Match[]>([])
  const [currentView, setCurrentView] = useState<"giver" | null>(null)
  const [selectedGiver, setSelectedGiver] = useState("")
  const [colorfulMode, setColorfulMode] = useState(false)

  const addParticipant = (e: React.FormEvent) => {
    e.preventDefault()
    if (newName.trim() && !participants.find((p) => p.name.toLowerCase() === newName.toLowerCase())) {
      setParticipants([...participants, { id: crypto.randomUUID(), name: newName.trim() }])
      setNewName("")
    }
  }

  const removeParticipant = (id: string) => {
    setParticipants(participants.filter((p) => p.id !== id))
    setMatches([])
  }

  const shuffleArray = <T,>(array: T[]): T[] => {
    const shuffled = [...array]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }

  const performDraw = () => {
    if (participants.length < 3) {
      alert("É necessário pelo menos 3 participantes!")
      return
    }

    let valid = false
    let attempts = 0
    let result: Match[] = []

    while (!valid && attempts < 100) {
      const givers = [...participants]
      const receivers = shuffleArray([...participants])

      result = givers.map((giver, index) => ({
        giver: giver.name,
        receiver: receivers[index].name,
      }))

      valid = result.every((match) => match.giver !== match.receiver)
      attempts++
    }

    if (valid) {
      setMatches(result)
      setCurrentView(null)
      setSelectedGiver("")
    } else {
      alert("Não foi possível realizar o sorteio. Tente novamente!")
    }
  }

  const viewMatch = () => {
    if (selectedGiver) {
      setCurrentView("giver")
    }
  }

  const resetDraw = () => {
    setMatches([])
    setCurrentView(null)
    setSelectedGiver("")
  }

  const currentMatch = matches.find((m) => m.giver === selectedGiver)

  return (
    <div
      className={`min-h-screen p-4 md:p-8 ${colorfulMode ? "bg-gradient-to-br from-festive-cream via-festive-pink to-festive-cream" : "bg-background"}`}
    >
      <div className="fixed top-4 right-4 z-10">
        <Button
          onClick={() => setColorfulMode(!colorfulMode)}
          variant="outline"
          size="icon"
          className={`shadow-lg ${colorfulMode ? "bg-card/95 backdrop-blur border-festive-green/30 hover:bg-card" : "bg-card hover:bg-accent"}`}
        >
          <Palette className="w-5 h-5" />
        </Button>
      </div>

      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-8 md:mb-12">
          <div className="flex justify-center items-center gap-3 mb-4">
            <Gift
              className={`w-12 h-12 md:w-16 md:h-16 animate-bounce ${colorfulMode ? "text-festive-green" : "text-foreground"}`}
            />
            <h1
              className={`text-4xl md:text-6xl font-bold font-serif text-balance ${colorfulMode ? "text-festive-green" : "text-foreground"}`}
            >
              Amigo Secreto
            </h1>
            <Sparkles
              className={`w-12 h-12 md:w-16 md:h-16 animate-pulse ${colorfulMode ? "text-festive-coral" : "text-foreground"}`}
            />
          </div>
          <p className="text-lg md:text-xl text-foreground/80 text-pretty">
            Organize seu sorteio de forma simples e divertida!
          </p>
        </div>

        {matches.length === 0 ? (
          <div className="space-y-6">
            <Card
              className={`shadow-lg bg-card/95 backdrop-blur ${colorfulMode ? "border-2 border-festive-green/20" : "border"}`}
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Users className={`w-6 h-6 ${colorfulMode ? "text-festive-green" : "text-foreground"}`} />
                  Participantes
                </CardTitle>
                <CardDescription>Adicione os nomes das pessoas que vão participar do sorteio</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <form onSubmit={addParticipant} className="flex gap-2">
                  <Input
                    type="text"
                    placeholder="Nome do participante"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className={colorfulMode ? "flex-1 border-festive-green/30 focus:border-festive-green" : "flex-1"}
                  />
                  <Button
                    type="submit"
                    className={colorfulMode ? "bg-festive-green hover:bg-festive-green/90 text-white" : ""}
                  >
                    Adicionar
                  </Button>
                </form>

                {participants.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      {participants.length} participante{participants.length !== 1 ? "s" : ""} adicionado
                      {participants.length !== 1 ? "s" : ""}
                    </p>
                    <div className="grid gap-2">
                      {participants.map((participant) => (
                        <div
                          key={participant.id}
                          className={`flex items-center justify-between p-3 rounded-lg ${colorfulMode ? "bg-festive-cream/50 border border-festive-green/20" : "bg-accent/50 border"}`}
                        >
                          <span className="font-medium text-foreground">{participant.name}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeParticipant(participant.id)}
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {participants.length >= 3 && (
                  <Button
                    onClick={performDraw}
                    className={`w-full text-lg py-6 ${colorfulMode ? "bg-festive-coral hover:bg-festive-coral/90 text-white" : ""}`}
                  >
                    <Gift className="w-5 h-5 mr-2" />
                    Realizar Sorteio
                  </Button>
                )}

                {participants.length > 0 && participants.length < 3 && (
                  <p className="text-sm text-center text-muted-foreground">
                    Adicione pelo menos {3 - participants.length} participante{3 - participants.length !== 1 ? "s" : ""}{" "}
                    para realizar o sorteio
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="space-y-6">
            <Card
              className={`shadow-lg bg-card/95 backdrop-blur ${colorfulMode ? "border-2 border-festive-green/20" : "border"}`}
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl text-center justify-center">
                  <Sparkles className={`w-6 h-6 ${colorfulMode ? "text-festive-coral" : "text-foreground"}`} />
                  Sorteio Realizado!
                </CardTitle>
                <CardDescription className="text-center">
                  Cada participante deve selecionar seu nome e ver quem tirou
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {currentView === null ? (
                  <>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Selecione seu nome:</label>
                      <select
                        value={selectedGiver}
                        onChange={(e) => setSelectedGiver(e.target.value)}
                        className={`w-full p-3 rounded-lg border bg-background focus:outline-none focus:ring-2 ${colorfulMode ? "border-festive-green/30 focus:border-festive-green focus:ring-festive-green/20" : "border-input focus:border-ring focus:ring-ring/20"}`}
                      >
                        <option value="">Escolha seu nome...</option>
                        {matches.map((match) => (
                          <option key={match.giver} value={match.giver}>
                            {match.giver}
                          </option>
                        ))}
                      </select>
                    </div>

                    <Button
                      onClick={viewMatch}
                      disabled={!selectedGiver}
                      className={`w-full text-lg py-6 ${colorfulMode ? "bg-festive-green hover:bg-festive-green/90 text-white" : ""}`}
                    >
                      <Gift className="w-5 h-5 mr-2" />
                      Ver Meu Amigo Secreto
                    </Button>

                    <Button
                      onClick={resetDraw}
                      variant="outline"
                      className={`w-full ${colorfulMode ? "border-festive-coral text-festive-coral hover:bg-festive-coral/10 bg-transparent" : ""}`}
                    >
                      Fazer Novo Sorteio
                    </Button>
                  </>
                ) : (
                  <>
                    <div className="text-center p-8 space-y-4">
                      <Gift
                        className={`w-16 h-16 mx-auto animate-bounce ${colorfulMode ? "text-festive-coral" : "text-foreground"}`}
                      />
                      <div>
                        <p className="text-lg text-muted-foreground mb-2">Você tirou:</p>
                        <p
                          className={`text-4xl font-bold font-serif ${colorfulMode ? "text-festive-green" : "text-foreground"}`}
                        >
                          {currentMatch?.receiver}
                        </p>
                      </div>
                      <p className="text-sm text-muted-foreground italic">Não conte para ninguém! 🤫</p>
                    </div>

                    <Button
                      onClick={() => {
                        setCurrentView(null)
                        setSelectedGiver("")
                      }}
                      className={`w-full ${colorfulMode ? "bg-festive-green hover:bg-festive-green/90 text-white" : ""}`}
                    >
                      Voltar
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
