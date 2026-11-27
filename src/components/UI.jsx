import { atom, useAtom } from "jotai";
import { useEffect, useState } from "react";
import pageFlipAudio from '../audios/page-flip-01a.mp3'; // Importando o Audio
import logoImage from '../images/wawasensei-white.png'; // Importando a Logo

const pictures = [
  "DSC00680",
  "DSC00933",
  "DSC00966",
  "DSC00983",
  "DSC01011",
  "DSC01040",
  "DSC01064",
  "DSC01071",
  "DSC01103",
  "DSC01145",
  "DSC01420",
  "DSC01461",
  "DSC01489",
  "DSC02031",
  "DSC02064",
  "DSC02069",
  "DSC02070",
  "DSC02071",
];

export const pageAtom = atom(0);
export const pages = [
  {
    front: "book-cover",
    back: pictures[0],
  },
];
for (let i = 1; i < pictures.length - 1; i += 2) {
  pages.push({
    front: pictures[i % pictures.length],
    back: pictures[(i + 1) % pictures.length],
  });
}

pages.push({
  front: pictures[pictures.length - 1],
  back: "book-back",
});

export const UI = () => {
  const [page, setPage] = useAtom(pageAtom);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  useEffect(() => {
    const audio = new Audio(pageFlipAudio); // Usando a variável do audio
    audio.play().catch(() => {
      // Ignora o erro de autoplay bloqueado pelo navegador
    });
  }, [page]);

  return (
    <>
      <main className=" pointer-events-none select-none z-10 fixed  inset-0  flex justify-between flex-col">
        <div className="pointer-events-auto mt-10 ml-4 flex flex-col items-start gap-3">
          <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
            <img className="w-40 translate-x-10" src={logoImage} /> {/* Usando a variável da logo */}
          </a>
          
          <div className="flex gap-4 text-white font-bold text-sm bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">
            <a href="https://instagram.com/prof.mariogabriel?avpt=MWN5bWczdWh4MXowYg==" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors">
              Instagram
            </a>
            <a href="https://facebook.com/bibliotecateologicadigital/?_rdc=1&_rdr#" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors">
              Facebook
            </a>
            <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">
              WhatsApp
            </a>
          </div> 
          
        <div className="flex flex-col md:flex-row gap-4 mt-6 pointer-events-auto">
          
          <div className="flex flex-col items-center p-5 bg-black/60 border border-green-500/50 rounded-2xl backdrop-blur-md shadow-xl w-64">
            <span className="text-green-400 text-sm font-bold uppercase tracking-wider mb-1">Oferta de Lançamento</span>
            <span className="text-gray-400 line-through text-sm">De R$ 97,00</span>
            <span className="text-white text-3xl font-black">12x R$ 4,86</span>
            <a 
              href="https://pay.hotmart.com/F108595826T?off=rkm8rl70" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-4 w-full text-center bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-6 rounded-lg transition-transform hover:scale-105"
            >
              Comprar Parcelado
            </a>
          </div>

          <div className="flex flex-col items-center p-5 bg-black/60 border border-yellow-500/50 rounded-2xl backdrop-blur-md shadow-xl w-64">
            <span className="text-yellow-400 text-sm font-bold uppercase tracking-wider mb-1">Melhor Oferta</span>
            <span className="text-gray-400 line-through text-sm">De R$ 47,00</span>
            <span className="text-white text-3xl font-black">R$ 37,00</span>
            <a 
              href="https://pay.hotmart.com/F108595826T?off=iqjdwfrl" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-4 w-full text-center bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-3 px-6 rounded-lg transition-transform hover:scale-105"
            >
              Comprar à Vista
            </a>
          </div>

        </div>

        <button 
          className="mt-4 pointer-events-auto bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold py-2 px-6 rounded-full backdrop-blur-md transition-all"
          onClick={() => setIsDetailsOpen(true)}
        >
          Detalhes do Livro
        </button>
        </div>
        <div className="w-full overflow-auto pointer-events-auto flex justify-center">
          <div className="overflow-auto flex items-center gap-4 max-w-full p-10">
            {[...pages].map((_, index) => (
              <button
                key={index}
                className={`border-transparent hover:border-white transition-all duration-300  px-4 py-3 rounded-full  text-lg uppercase shrink-0 border ${
                  index === page
                    ? "bg-white/90 text-black"
                    : "bg-black/30 text-white"
                }`}
                onClick={() => setPage(index)}
              >
                {index === 0 ? "CAPA" : `PÁGINA ${index}`}
              </button>
            ))}
            <button
              className={`border-transparent hover:border-white transition-all duration-300  px-4 py-3 rounded-full  text-lg uppercase shrink-0 border ${
                page === pages.length
                  ? "bg-white/90 text-black"
                  : "bg-black/30 text-white"
              }`}
              onClick={() => setPage(pages.length)}
            >
              CONTRACAPA
            </button>
          </div>
        </div>
      </main>

      <div className="fixed inset-0 flex items-center -rotate-2 select-none">
        <div className="relative">
          <div className="bg-white/0  animate-horizontal-scroll flex items-center gap-8 w-max px-8">
            <h1 className="shrink-0 text-white text-10xl font-black ">
              Explore as Escrituras Sagradas
            </h1>
            <h2 className="shrink-0 text-white text-8xl italic font-light">
              Uma Jornada pelo Mundo Acadêmico
            </h2>
            <h2 className="shrink-0 text-white text-12xl font-bold">
              Teologia e Conhecimento
            </h2>
            <h2 className="shrink-0 text-transparent text-12xl font-bold italic outline-text">
              Com Mario G. S. Carvalho
            </h2>
            <h2 className="shrink-0 text-white text-9xl font-medium">
              Descubra Novos Temas
            </h2>
            <h2 className="shrink-0 text-white text-9xl font-extralight italic">
              Aprofunde seus Estudos
            </h2>
            <h2 className="shrink-0 text-white text-13xl font-bold">
              Sabedoria e Fé
            </h2>
            <h2 className="shrink-0 text-transparent text-13xl font-bold outline-text italic">
              Leia Agora
            </h2>
          </div>
          <div className="absolute top-0 left-0 bg-white/0 animate-horizontal-scroll-2 flex items-center gap-8 px-8 w-max">
            <h1 className="shrink-0 text-white text-10xl font-black ">
              Explore as Escrituras Sagradas
            </h1>
            <h2 className="shrink-0 text-white text-8xl italic font-light">
              Uma Jornada pelo Mundo Acadêmico
            </h2>
            <h2 className="shrink-0 text-white text-12xl font-bold">
              Teologia e Conhecimento
            </h2>
            <h2 className="shrink-0 text-transparent text-12xl font-bold italic outline-text">
              Com Mario G. S. Carvalho
            </h2>
            <h2 className="shrink-0 text-white text-9xl font-medium">
              Descubra Novos Temas
            </h2>
            <h2 className="shrink-0 text-white text-9xl font-extralight italic">
              Aprofunde seus Estudos
            </h2>
            <h2 className="shrink-0 text-white text-13xl font-bold">
              Sabedoria e Fé
            </h2>
            <h2 className="shrink-0 text-transparent text-13xl font-bold outline-text italic">
              Leia Agora
            </h2>
          </div>
        </div>
      </div>
      
      {isDetailsOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md pointer-events-auto">
          <div className="bg-[#111] border border-yellow-500/30 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button 
              onClick={() => setIsDetailsOpen(false)}
              className="absolute top-4 right-4 bg-black/50 hover:bg-red-500 text-white w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold transition-colors z-10"
            >
              ✕
            </button>
            <div className="p-8 text-gray-300 leading-relaxed text-base md:text-lg">
              <h2 className="text-3xl font-black text-white mb-6 leading-tight">
                <span className="text-yellow-400">📖</span> Você já passou direto por “côvado”, “siclo” ou “talento” sem saber o que realmente significavam?
              </h2>
              <p className="mb-6">
                Em <strong className="text-white">DO CÔVADO AO TALENTO</strong>, você entra no mundo real das Escrituras: estradas, mercados, balanças, colheitas e templos. Entenda as medidas bíblicas e descubra uma nova dimensão da Palavra, com linguagem acessível, base bíblica e cuidado Eclesiástico.
              </p>
              <h3 className="text-xl font-bold text-yellow-400 mt-8 mb-4 flex items-center gap-2">
                🔎 O QUE VOCÊ VAI DESCOBRIR:
              </h3>
              <ul className="list-disc pl-5 space-y-2 mb-8 marker:text-yellow-500">
                <li>Quanto pesava um talento e como a própria Bíblia revela a conta</li>
                <li>O tamanho da Arca de Noé (mais comprida que um campo de futebol!)</li>
                <li>Por que as fontes divergem sobre a altura de Golias</li>
                <li>A moeda no peixe, os cambistas do templo e a oferta da viúva</li>
                <li>Quantos litros de vinho havia nas talhas de Caná</li>
                <li>Quanto ouro cobriu o Templo de Salomão</li>
                <li>O que era o “caminho de um sábado”</li>
                <li>Os 153 peixes: segredo escondido ou apenas um número?</li>
              </ul>
              <h3 className="text-xl font-bold text-yellow-400 mt-8 mb-4 flex items-center gap-2">
                ✅ IDEAL PARA VOCÊ QUE:
              </h3>
              <ul className="list-disc pl-5 space-y-2 mb-8 marker:text-yellow-500">
                <li>Estuda a Bíblia, ensina na Escola Dominical ou prega</li>
                <li>Quer entender o contexto de textos do Antigo e do Novo Testamento</li>
                <li>Deseja evitar interpretações sem base no texto</li>
              </ul>
              <h3 className="text-xl font-bold text-yellow-400 mt-8 mb-4 flex items-center gap-2">
                📚 DENTRO DO EBOOK:
              </h3>
              <p className="mb-8">
                17 capítulos em 6 partes, estudos de caso, tabelas de equivalências, perguntas para reflexão e um método em 7 passos para estudar qualquer medida bíblica.
              </p>
              <h3 className="text-xl font-bold text-yellow-400 mt-8 mb-4 flex items-center gap-2">
                🌱 O RESULTADO:
              </h3>
              <p className="mb-8">
                Leitura mais profunda, aulas e pregações mais seguras e mais admiração por um Deus que se fez conhecer em lugares reais.
              </p>
              <div className="bg-white/5 border-l-4 border-yellow-500 p-4 rounded-r-lg mb-8">
                <p className="mb-2">
                  <strong className="text-white">✍️ Escrito por Mario Gabriel</strong>, professor de Teologia Sistemática Pentecostal, com rigor acadêmico e coração Cristocêntrico.
                </p>
                <p>
                  Mais estudo, menos achismo: números aproximados, fontes comparadas e honestidade com o texto.
                </p>
              </div>
              <div className="bg-gradient-to-r from-green-900/40 to-black p-6 rounded-xl border border-green-500/30 text-center mb-4">
                <h3 className="text-2xl font-bold text-white mb-2">🚀 LANÇAMENTO</h3>
                <p className="text-lg mb-4 text-gray-300">De <span className="line-through">R$ 97,00</span> por <strong className="text-green-400 text-2xl">R$ 47,00</strong> ou <strong className="text-green-400">R$ 37,00 à vista</strong>.</p>
                <p className="mb-6 text-sm">Cada passagem com números vai ganhar vida diante dos seus olhos. Garanta agora o seu ebook e leia a Bíblia com novos olhos.</p>
                <a 
                  href="https://pay.hotmart.com/F108595826T?off=rkm8rl70" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-8 rounded-full transition-transform hover:scale-105 shadow-[0_0_20px_rgba(34,197,94,0.4)]"
                >
                  👉 Comprar Agora
                </a>
                <p className="text-xs text-gray-500 mt-3">Oferta por tempo limitado.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};