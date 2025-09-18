import React from "react";
import SpeakerCard from "./components/SpeakerCard";

const speakers = [
  {
    name: "Isabela Merced",
    title: "Especialista em IA Ética",
    imageUrl: "/Images/IsabelaMerced.png",
    biography:
      "Isabela Merced é uma renomada pesquisadora na área de inteligência artificial ética, com foco em sistemas responsáveis e vieses algorítmicos. Lidera projetos que buscam a inclusão e a equidade no desenvolvimento de novas tecnologias, promovendo o uso ético da IA para o bem-estar social. Sua pesquisa explora como a IA pode ser desenvolvida para ser transparente e justa, minimizando vieses e garantindo que beneficie a todos.",
  },
  {
    name: "Pedro Pascal",
    title: "Pioneiro em Green Tech",
    imageUrl: "/Images/PedroPascal.png",
    biography:
      "Pedro Pascal é um visionário no campo da tecnologia verde e sustentabilidade. Com mais de 15 anos de experiência, ele desenvolve soluções inovadoras para energias renováveis e economia circular, impactando positivamente o meio ambiente. Sua paixão é criar tecnologias que não só sejam eficientes, mas também ajudem a preservar o planeta para as futuras gerações, desde sistemas de armazenamento de energia até métodos de reciclagem avançados.",
  },
  {
    name: "Bella Ramsey",
    title: "Arquiteta de Cidades Inteligentes",
    imageUrl: "/Images/BellaRamsey.png",
    biography:
      "Bella Ramsey é uma arquiteta urbana com especialização em cidades inteligentes e IoT. Seus projetos integram tecnologia e urbanismo para criar espaços mais eficientes, sustentáveis e conectados para o futuro. Ela acredita que a tecnologia deve ser usada para melhorar a qualidade de vida nas cidades, otimizando o transporte, a gestão de resíduos e o consumo de energia através de soluções inovadoras de IoT e análise de dados.",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-5xl font-extrabold text-center text-gray-800 mb-16">
        Nossos Palestrantes
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {speakers.map((speaker, index) => (
          <SpeakerCard
            key={index}
            name={speaker.name}
            title={speaker.title}
            imageUrl={speaker.imageUrl}
            biography={speaker.biography}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
