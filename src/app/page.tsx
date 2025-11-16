'use client'

import { useState, useEffect } from 'react'
import { Book, Heart, Crown, ChevronRight, BookOpen, Star, Lock, CheckCircle, ArrowRight, Menu, X, Target, Zap, Shield } from 'lucide-react'

interface Chapter {
  id: number
  title: string
  description: string
  content: string
  isUnlocked: boolean
  duration: string
}

const chapters: Chapter[] = [
  {
    id: 1,
    title: "Desperte Seu Instinto Primitivo",
    description: "Compreenda os fundamentos da masculinidade autêntica e dominante",
    content: `
      <h2 class="text-2xl font-bold text-red-500 mb-4">Capítulo 1: Desperte Seu Instinto Primitivo</h2>
      
      <p class="mb-4">O instinto primitivo masculino não é sobre agressividade ou controle tóxico. É sobre reconectar-se com sua essência natural de liderança, proteção e força interior.</p>
      
      <h3 class="text-xl font-semibold text-red-400 mb-3">Os 5 Pilares do Instinto Primitivo:</h3>
      
      <div class="space-y-4">
        <div class="bg-black/20 p-4 rounded-lg border-l-4 border-red-500">
          <h4 class="font-semibold text-red-300">1. Confiança Inabalável</h4>
          <p>Desenvolva uma confiança que vem de dentro, baseada no autoconhecimento e crescimento pessoal contínuo.</p>
        </div>
        
        <div class="bg-black/20 p-4 rounded-lg border-l-4 border-red-500">
          <h4 class="font-semibold text-red-300">2. Liderança Natural</h4>
          <p>Aprenda a liderar através do exemplo, criando estabilidade e direção em todos os aspectos da vida.</p>
        </div>
        
        <div class="bg-black/20 p-4 rounded-lg border-l-4 border-red-500">
          <h4 class="font-semibold text-red-300">3. Comunicação Poderosa</h4>
          <p>Desenvolva uma comunicação clara, direta e magnética que inspire confiança e respeito.</p>
        </div>
        
        <div class="bg-black/20 p-4 rounded-lg border-l-4 border-red-500">
          <h4 class="font-semibold text-red-300">4. Presença Dominante</h4>
          <p>Cultive uma presença que naturalmente comanda atenção e inspira admiração.</p>
        </div>
        
        <div class="bg-black/20 p-4 rounded-lg border-l-4 border-red-500">
          <h4 class="font-semibold text-red-300">5. Instinto Protetor</h4>
          <p>Desenvolva o instinto protetor saudável que cria segurança e estabilidade ao seu redor.</p>
        </div>
      </div>
      
      <p class="mt-6 text-gray-300">Estes pilares formam a base sólida sobre a qual construiremos sua transformação em um homem verdadeiramente dominante.</p>
    `,
    isUnlocked: true,
    duration: "15 min"
  },
  {
    id: 2,
    title: "Presença Magnética e Dominante",
    description: "Como cultivar uma presença que naturalmente atrai e comanda respeito",
    content: `
      <h2 class="text-2xl font-bold text-red-500 mb-4">Capítulo 2: Presença Magnética e Dominante</h2>
      
      <p class="mb-4">A presença magnética é uma qualidade que separa homens comuns de homens verdadeiramente dominantes. É algo que pode ser desenvolvido através de práticas específicas.</p>
      
      <h3 class="text-xl font-semibold text-red-400 mb-3">Elementos da Presença Dominante:</h3>
      
      <div class="space-y-4">
        <div class="bg-black/20 p-4 rounded-lg">
          <h4 class="font-semibold text-red-300 mb-2">Linguagem Corporal Alpha</h4>
          <p>Postura ereta, movimentos deliberados e contato visual intenso são fundamentais para projetar dominância.</p>
        </div>
        
        <div class="bg-black/20 p-4 rounded-lg">
          <h4 class="font-semibold text-red-300 mb-2">Voz Comandante</h4>
          <p>Desenvolva um tom de voz profundo, calmo e autoritário que transmite poder natural.</p>
        </div>
        
        <div class="bg-black/20 p-4 rounded-lg">
          <h4 class="font-semibold text-red-300 mb-2">Energia Dominante</h4>
          <p>Cultive uma energia interna centrada e poderosa que naturalmente atrai e influencia.</p>
        </div>
        
        <div class="bg-black/20 p-4 rounded-lg">
          <h4 class="font-semibold text-red-300 mb-2">Controle Emocional</h4>
          <p>Mantenha sempre o controle emocional, sendo o ponto de estabilidade em qualquer situação.</p>
        </div>
      </div>
    `,
    isUnlocked: false,
    duration: "20 min"
  },
  {
    id: 3,
    title: "Comunicação que Domina",
    description: "Técnicas avançadas de comunicação para influenciar e liderar",
    content: `
      <h2 class="text-2xl font-bold text-red-500 mb-4">Capítulo 3: Comunicação que Domina</h2>
      
      <p class="mb-4">A comunicação é sua ferramenta mais poderosa para estabelecer dominância e construir relacionamentos profundos.</p>
      
      <div class="space-y-4">
        <div class="bg-black/20 p-4 rounded-lg">
          <h4 class="font-semibold text-red-300 mb-2">Escuta Estratégica</h4>
          <p>Aprenda a ouvir não apenas palavras, mas intenções, emoções e necessidades não expressas.</p>
        </div>
        
        <div class="bg-black/20 p-4 rounded-lg">
          <h4 class="font-semibold text-red-300 mb-2">Assertividade Dominante</h4>
          <p>Como expressar suas necessidades e limites de forma clara e inabalável.</p>
        </div>
        
        <div class="bg-black/20 p-4 rounded-lg">
          <h4 class="font-semibold text-red-300 mb-2">Influência Magnética</h4>
          <p>Técnicas para influenciar positivamente e inspirar ação através da comunicação.</p>
        </div>
      </div>
    `,
    isUnlocked: false,
    duration: "18 min"
  },
  {
    id: 4,
    title: "Liderança Primitiva",
    description: "Como liderar com força, sabedoria e proteção natural",
    content: `
      <h2 class="text-2xl font-bold text-red-500 mb-4">Capítulo 4: Liderança Primitiva</h2>
      
      <p class="mb-4">A liderança primitiva é sobre assumir naturalmente o comando, proteger e guiar aqueles ao seu redor.</p>
      
      <div class="space-y-4">
        <div class="bg-black/20 p-4 rounded-lg">
          <h4 class="font-semibold text-red-300 mb-2">Tomada de Decisão Alpha</h4>
          <p>Como tomar decisões rápidas e assertivas que inspiram confiança e respeito.</p>
        </div>
        
        <div class="bg-black/20 p-4 rounded-lg">
          <h4 class="font-semibold text-red-300 mb-2">Proteção e Provisão</h4>
          <p>Desenvolva o instinto natural de proteger e prover para aqueles sob sua liderança.</p>
        </div>
      </div>
    `,
    isUnlocked: false,
    duration: "25 min"
  },
  {
    id: 5,
    title: "Dominância Sexual e Emocional",
    description: "Mantenha a atração e conexão através da dominância saudável",
    content: `
      <h2 class="text-2xl font-bold text-red-500 mb-4">Capítulo 5: Dominância Sexual e Emocional</h2>
      
      <p class="mb-4">A dominância sexual e emocional saudável é fundamental para relacionamentos apaixonados e duradouros.</p>
      
      <div class="space-y-4">
        <div class="bg-black/20 p-4 rounded-lg">
          <h4 class="font-semibold text-red-300 mb-2">Tensão Sexual Magnética</h4>
          <p>Como criar e manter tensão sexual através da sua presença e comportamento.</p>
        </div>
        
        <div class="bg-black/20 p-4 rounded-lg">
          <h4 class="font-semibold text-red-300 mb-2">Liderança Emocional</h4>
          <p>Seja o líder emocional que guia o relacionamento através de altos e baixos.</p>
        </div>
      </div>
    `,
    isUnlocked: false,
    duration: "22 min"
  }
]

export default function InstintoPrimitivoApp() {
  const [currentView, setCurrentView] = useState<'home' | 'chapter'>('home')
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null)
  const [completedChapters, setCompletedChapters] = useState<number[]>([])
  const [readingProgress, setReadingProgress] = useState<Record<number, number>>({})
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Carregar progresso do localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('instinto-primitivo-progress')
    const savedCompleted = localStorage.getItem('instinto-primitivo-completed')
    
    if (savedProgress) {
      setReadingProgress(JSON.parse(savedProgress))
    }
    if (savedCompleted) {
      setCompletedChapters(JSON.parse(savedCompleted))
    }
  }, [])

  // Salvar progresso no localStorage
  const saveProgress = (chapterId: number, progress: number) => {
    const newProgress = { ...readingProgress, [chapterId]: progress }
    setReadingProgress(newProgress)
    localStorage.setItem('instinto-primitivo-progress', JSON.stringify(newProgress))
  }

  const markChapterComplete = (chapterId: number) => {
    if (!completedChapters.includes(chapterId)) {
      const newCompleted = [...completedChapters, chapterId]
      setCompletedChapters(newCompleted)
      localStorage.setItem('instinto-primitivo-completed', JSON.stringify(newCompleted))
      
      // Desbloquear próximo capítulo
      const nextChapter = chapters.find(ch => ch.id === chapterId + 1)
      if (nextChapter) {
        nextChapter.isUnlocked = true
      }
    }
  }

  const openChapter = (chapter: Chapter) => {
    if (!chapter.isUnlocked) return
    setSelectedChapter(chapter)
    setCurrentView('chapter')
    setIsMobileMenuOpen(false)
  }

  const goHome = () => {
    setCurrentView('home')
    setSelectedChapter(null)
    setIsMobileMenuOpen(false)
  }

  if (currentView === 'chapter' && selectedChapter) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-900">
        {/* Header do Capítulo */}
        <div className="bg-black/50 backdrop-blur-sm border-b border-red-500/20 sticky top-0 z-50">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={goHome}
                className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors"
              >
                <ArrowRight className="w-5 h-5 rotate-180" />
                <span className="hidden sm:inline">Voltar ao Índice</span>
              </button>
              
              <div className="flex items-center gap-3">
                <Zap className="w-6 h-6 text-red-500" />
                <span className="text-white font-semibold">Capítulo {selectedChapter.id}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Conteúdo do Capítulo */}
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-red-500/20">
            <div 
              className="prose prose-invert prose-red max-w-none"
              dangerouslySetInnerHTML={{ __html: selectedChapter.content }}
            />
            
            {/* Botão de Conclusão */}
            <div className="mt-8 pt-6 border-t border-red-500/20">
              <button
                onClick={() => markChapterComplete(selectedChapter.id)}
                className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-2xl"
              >
                <CheckCircle className="w-5 h-5" />
                Marcar como Concluído
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-900">
      {/* Header */}
      <header className="bg-black/50 backdrop-blur-sm border-b border-red-500/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-red-600 to-red-700 p-2 rounded-xl shadow-2xl">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-white">Instinto Primitivo</h1>
                <p className="text-red-400 text-sm">Desperte o Homem Dominante</p>
              </div>
            </div>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white p-2"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            
            {/* Desktop Stats */}
            <div className="hidden md:flex items-center gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-red-500">{completedChapters.length}</div>
                <div className="text-xs text-gray-400">Concluídos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-500">{chapters.length}</div>
                <div className="text-xs text-gray-400">Total</div>
              </div>
            </div>
          </div>
          
          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pt-4 border-t border-red-500/20">
              <div className="flex justify-around">
                <div className="text-center">
                  <div className="text-xl font-bold text-red-500">{completedChapters.length}</div>
                  <div className="text-xs text-gray-400">Concluídos</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-red-500">{chapters.length}</div>
                  <div className="text-xs text-gray-400">Total</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-4 py-2 mb-6">
              <Zap className="w-4 h-4 text-red-500" />
              <span className="text-red-400 text-sm font-medium">Método Exclusivo</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Desperte Seu
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600"> Instinto Primitivo</span>
            </h2>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Reconecte-se com sua essência masculina primitiva e torne-se o homem dominante que você nasceu para ser. Desenvolva presença magnética, liderança natural e relacionamentos extraordinários.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-red-500/20 shadow-2xl">
                <div className="flex items-center gap-3">
                  <Target className="w-6 h-6 text-red-500" />
                  <div className="text-left">
                    <div className="text-white font-semibold">Dominância</div>
                    <div className="text-gray-400 text-sm">Natural</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-red-500/20 shadow-2xl">
                <div className="flex items-center gap-3">
                  <Zap className="w-6 h-6 text-red-500" />
                  <div className="text-left">
                    <div className="text-white font-semibold">Presença</div>
                    <div className="text-gray-400 text-sm">Magnética</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-red-500/20 shadow-2xl">
                <div className="flex items-center gap-3">
                  <Shield className="w-6 h-6 text-red-500" />
                  <div className="text-left">
                    <div className="text-white font-semibold">Liderança</div>
                    <div className="text-gray-400 text-sm">Primitiva</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capítulos */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Jornada de Despertar</h3>
            <p className="text-gray-300 text-lg">5 capítulos para despertar o homem primitivo dentro de você</p>
          </div>
          
          <div className="grid gap-6 md:gap-8">
            {chapters.map((chapter, index) => (
              <div
                key={chapter.id}
                className={`group relative bg-black/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 border transition-all duration-300 shadow-2xl ${
                  chapter.isUnlocked
                    ? 'border-red-500/20 hover:border-red-500/40 cursor-pointer hover:bg-black/40 hover:shadow-red-500/10'
                    : 'border-gray-700/20 opacity-60'
                }`}
                onClick={() => openChapter(chapter)}
              >
                <div className="flex items-start gap-4 md:gap-6">
                  {/* Número do Capítulo */}
                  <div className={`flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-xl flex items-center justify-center font-bold text-lg md:text-xl shadow-2xl ${
                    chapter.isUnlocked
                      ? 'bg-gradient-to-r from-red-600 to-red-700 text-white'
                      : 'bg-gray-700 text-gray-400'
                  }`}>
                    {chapter.isUnlocked ? chapter.id : <Lock className="w-5 h-5 md:w-6 md:h-6" />}
                  </div>
                  
                  {/* Conteúdo */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-4 mb-3">
                      <h4 className="text-xl md:text-2xl font-bold text-white group-hover:text-red-400 transition-colors">
                        {chapter.title}
                      </h4>
                      
                      <div className="flex items-center gap-3">
                        {completedChapters.includes(chapter.id) && (
                          <div className="flex items-center gap-1 text-green-400">
                            <CheckCircle className="w-4 h-4" />
                            <span className="text-sm font-medium">Concluído</span>
                          </div>
                        )}
                        
                        <div className="flex items-center gap-1 text-gray-400">
                          <BookOpen className="w-4 h-4" />
                          <span className="text-sm">{chapter.duration}</span>
                        </div>
                        
                        {chapter.isUnlocked && (
                          <ChevronRight className="w-5 h-5 text-red-500 group-hover:translate-x-1 transition-transform" />
                        )}
                      </div>
                    </div>
                    
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                      {chapter.description}
                    </p>
                    
                    {/* Barra de Progresso */}
                    {readingProgress[chapter.id] && (
                      <div className="mt-4">
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-red-500 to-red-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${readingProgress[chapter.id]}%` }}
                          />
                        </div>
                        <p className="text-xs text-gray-400 mt-1">
                          Progresso: {readingProgress[chapter.id]}%
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                
                {!chapter.isUnlocked && (
                  <div className="absolute inset-0 bg-black/20 rounded-2xl flex items-center justify-center">
                    <div className="bg-black/80 backdrop-blur-sm rounded-xl px-4 py-2 border border-gray-700">
                      <p className="text-gray-400 text-sm font-medium">Complete o capítulo anterior</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-red-500/20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-6 h-6 text-red-500" />
            <span className="text-white font-bold text-lg">Instinto Primitivo</span>
          </div>
          <p className="text-gray-400">
            Desperte o homem dominante que existe dentro de você
          </p>
        </div>
      </footer>
    </div>
  )
}