"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ButtonBack from "../components/ButtonBack";
import ButtonNext from "../components/ButtonNext";
import Image from "next/image";
import etapa from "@/../public/2-de-2.png"

export default function PerguntasPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const totalSteps = 4;

    const [answers, setAnswers] = useState<{ [key: number]: string }>({});

    const handleOptionSelect = (stepNumber: number, option: string) => {
        setAnswers((prev) => ({
            ...prev,
            [stepNumber]: option,
        }));
    };

    const handleNext = () => {
        if (!answers[step]) return;

        if (step < totalSteps) {
            setStep(step + 1);
        } else {
            router.push("/quizFinalizado");
        }
    };

    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1);
        } else {
            router.back();
        }
    };

    const renderStep = () => {
        const questionData = [
            {
                title: "Quantos dados são gerados no mundo todos os dias (em média)?*",
                options: [
                    "O equivalente a 1 milhão de filmes em HD",
                    "O equivalente a 300 milhões de filmes em HD",
                    "O equivalente a 1 bilhão de filmes em HD",
                    "Nenhum, os dados somem no ar",
                ],
                progress: "25%",
                pontos: 25,
            },
            {
                title: "O que é Big Data?*",
                options: [
                    "Um programa de TV sobre tecnologia",
                    "Um grande volume de dados que precisa ser processado e analisado",
                    "Um tipo de banco digital",
                    "Um erro de digitação de “Big Date”",
                ],
                progress: "50%",
                pontos: 25,
            },
            {
                title: "Para que serve a Inteligência Artificial quando falamos de dados?*",
                options: [
                    "Para analisar grandes volumes de informações e gerar insights",
                    "Para criar memes automáticos",
                    "Para enviar spam",
                    "Para prever o futuro com magia",
                ],
                progress: "75%",
                pontos: 25,
            },
            {
                title:
                    "Qual dessas frases representa uma boa cultura de dados em uma empresa?*",
                options: [
                    "“Decidimos com base no que achamos.”",
                    "“Decidimos com base no que os dados mostram.”",
                    "“Não precisamos de números, só de sorte.”",
                    "“Vamos ver o que dá.”",
                ],
                progress: "100%",
                pontos: 25,
            },
        ];

        const current = questionData[step - 1];

        return (
            <div className="mt-2">
                <div className="flex justify-between items-center py-2">
                    <div className="font-semibold text-base text-(--orange)">
                        {String(step).padStart(2, "0")} de {String(totalSteps).padStart(2, "0")}
                    </div>
                    <div className="text-sm text-gray-500">{current.progress} completo</div>
                </div>

                <div className={`rounded-lg bg-gray-300 w-full h-2`}>
                    <div style={{ width: current.progress }} className={`bg-(--orange) h-full rounded-lg`}></div>
                </div>

                <p className="font-semibold text-sm mt-5">{current.title}</p>

                <ul className="flex gap-3 flex-col text-xs mt-5">
                    {current.options.map((option, idx) => {
                        const letter = String.fromCharCode(65 + idx);
                        const checked = answers[step] === letter;
                        return (
                            <li key={idx} className="flex gap-2 items-start">
                                <label className="flex gap-2 items-start cursor-pointer">
                                    <span className="w-4">{letter})</span>
                                    <input
                                        type="checkbox"
                                        checked={checked}
                                        onChange={() => handleOptionSelect(step, letter)}
                                        className="bg-white mt-0.5 accent-(--orange) rounded-sm appearance-none min-w-4 min-h-4 border checked:bg-(--orange) checked:border-(--orange) relative checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:absolute checked:after:top-0 checked:after:left-0.5"
                                    /> {option}
                                </label>
                            </li>
                        );
                    })}
                </ul>
            </div>
        );
    };

    return (
        <div>
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-(--orange) font-semibold text-lg">Quiz</h2>
                    <p className="font-light text-sm text-gray-500">
                        Responda para pontuar
                    </p>
                </div>
                <div>
                    <Image src={etapa} alt="Etapa 2 de 2" />
                </div>
            </div>

            <div className="bg-gray-100 rounded-xl p-3 py-5 mt-10">
                <h2 className="font-semibold text-gray-600">
                    O quanto você entende sobre o mundo de dados?
                </h2>

                {renderStep()}
            </div>

            <div className="flex justify-between items-center mt-10 gap-5">
                <div className="w-full">
                    <ButtonBack onClick={handleBack} />
                </div>
                <div className="w-full text-xs">
                    <ButtonNext
                        onClick={handleNext}
                        className={`${!answers[step] ? "opacity-50 cursor-not-allowed" : ""
                            }`}
                    >
                        {step === totalSteps ? "Finalizar" : "Próxima"}
                    </ButtonNext>
                </div>
            </div>
        </div>
    );
}