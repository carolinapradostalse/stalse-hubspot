"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ButtonBack from "../components/ButtonBack";
import ButtonNext from "../components/ButtonNext";
import Image from "next/image";
import etapa from "@/../public/2-de-2.png";
import RenderStep from "../components/RenderStep";

type AnswerMap = { [key: number]: string };

export default function PerguntasPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const [answers, setAnswers] = useState<AnswerMap>({});

  const questionData = [
    {
      title: "Quantos dados são gerados no mundo todos os dias (em média)?*",
      options: [
        "O equivalente a 1 milhão de filmes em HD",
        "O equivalente a 300 milhões de filmes em HD", // CORRETA
        "O equivalente a 1 bilhão de filmes em HD",
        "Nenhum, os dados somem no ar",
      ],
      correct: "B",
      progress: "25%",
      pontos: 25,
    },
    {
      title: "O que é Big Data?*",
      options: [
        "Um programa de TV sobre tecnologia",
        "Um grande volume de dados que precisa ser processado e analisado", // CORRETA
        "Um tipo de banco digital",
        "Um erro de digitação de “Big Date”",
      ],
      correct: "B",
      progress: "50%",
      pontos: 25,
    },
    {
      title: "Para que serve a Inteligência Artificial quando falamos de dados?*",
      options: [
        "Para analisar grandes volumes de informações e gerar insights", // CORRETA
        "Para criar memes automáticos",
        "Para enviar spam",
        "Para prever o futuro com magia",
      ],
      correct: "A",
      progress: "75%",
      pontos: 25,
    },
    {
      title: "Qual dessas frases representa uma boa cultura de dados em uma empresa?*",
      options: [
        "“Decidimos com base no que achamos.”",
        "“Decidimos com base no que os dados mostram.”", // CORRETA
        "“Não precisamos de números, só de sorte.”",
        "“Vamos ver o que dá.”",
      ],
      correct: "B",
      progress: "100%",
      pontos: 25,
    },
  ];

  const handleOptionSelect = (stepNumber: number, option: string) => {
    setAnswers((prev) => ({
      ...prev,
      [stepNumber]: option,
    }));
  };

  const sendToHubspot = async (properties: { [key: string]: any }) => {
    try {
      const response = await fetch("/api/hubspot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ properties })
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("Erro ao enviar para HubSpot:", data.error);
        return false;
      }

      console.log("Contato criado no HubSpot:", data);
      return true;
    } catch (err) {
      console.error("Erro ao enviar para HubSpot:", err);
      return false;
    }
  };

  const handleNext = async () => {
    if (!answers[step]) return;

    if (step < totalSteps) {
      setStep(step + 1);
      return;
    }

    // Calcula a pontuação
    let totalScore = 0;
    questionData.forEach((question, index) => {
      const userAnswer = answers[index + 1];
      if (userAnswer === question.correct) {
        totalScore += question.pontos;
      }
    });

    // Busca os dados do cadastro
    let cadastroRaw: string | null = null;
    try {
      cadastroRaw = localStorage.getItem("cadastroData");
    } catch (err) {
      console.warn("localStorage não disponível:", err);
    }

    let properties: { [key: string]: any } = {};

    if (cadastroRaw) {
      try {
        const parsed = JSON.parse(cadastroRaw);

        // Se o parsed for um objeto válido
        if (parsed && typeof parsed === "object") {
          properties = {
            email: parsed.email || "",
            empresa:
              typeof parsed.empresa === "boolean"
                ? parsed.empresa
                  ? "Sim"
                  : "Não"
                : parsed.empresa || "",
            nome_empresa: parsed.nome_empresa || parsed.company || "",
            comunicacao: parsed.comunicacao || "",
            termos: parsed.termos || "",
          };

          // Split do nome completo em firstName e lastName
          const fullName = parsed.firstname || parsed.nome || "";
          const nameParts = fullName.trim().split(" ");
          const firstName = nameParts.shift() || "";
          const lastName = nameParts.join(" "); // restante vira sobrenome

          properties.firstname = firstName;
          properties.lastname = lastName || "";
        }
      } catch (err) {
        console.warn("Erro ao parsear cadastroData do localStorage:", err);
      }
    }

    // Adiciona a pontuação do quiz
    properties.pontuacao_quiz = String(totalScore);

    console.log("Objeto pronto para envio ao HubSpot:", properties);

    // Salva localmente
    try {
      localStorage.setItem("cadastroData", JSON.stringify(properties));
      localStorage.setItem("quizScore", String(totalScore));
    } catch (err) {
      console.warn("Não foi possível salvar no localStorage:", err);
    }

    // Envia para HubSpot
    const success = await sendToHubspot(properties);
    if (success) {
      router.push("/quizFinalizado");
    } else {
      alert("Ocorreu um erro ao enviar seus dados. Tente novamente.");
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      router.back();
    }
  };

  const currentQuestion = questionData[step - 1];

  return (
    <div>
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-(--orange) font-semibold text-lg">Quiz</h2>
          <p className="font-light text-sm text-gray-500">Responda para pontuar</p>
        </div>
        <div>
          <Image src={etapa} alt="Etapa 2 de 2" />
        </div>
      </div>

      <div className="bg-gray-100 rounded-xl p-3 py-5 mt-10">
        <h2 className="font-semibold text-gray-600">
          O quanto você entende sobre o mundo de dados?
        </h2>

        <RenderStep
          step={step}
          totalSteps={totalSteps}
          currentQuestion={currentQuestion}
          selectedAnswer={answers[step]}
          onOptionSelect={handleOptionSelect}
        />
      </div>

      <div className="flex justify-between items-center mt-10 gap-5">
        <div className="w-full">
          <ButtonBack onClick={handleBack} />
        </div>
        <div className="w-full text-xs">
          <ButtonNext
            onClick={handleNext}
            className={`${!answers[step] ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {step === totalSteps ? "Finalizar" : "Próxima"}
          </ButtonNext>
        </div>
      </div>
    </div>
  );
}
