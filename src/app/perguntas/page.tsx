"use client";
import { useRouter } from "next/navigation";
import ButtonBack from "../components/ButtonBack";
import ButtonNext from "../components/ButtonNext";

export default function PerguntasPage() {
    const router = useRouter();

    return (
        <div>
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-(--orange) font-semibold text-lg">
                        Quiz
                    </h2>
                    <p className="font-light text-sm text-gray-500">Responda para pontuar</p>
                </div>
                <div>
                    1 de 4
                </div>
            </div>
            <div className="bg-gray-100 rounded-xl p-3 py-5 mt-10">
                <h2 className="font-semibold">
                    O quanto você entende sobre o mundo de dados?
                </h2>


                {/* <div className="mt-2 step1">
                    <div className="flex justify-between items-center py-2">
                        <div className="font-semibold text-base text-(--orange)">
                            01 de 04
                        </div>
                        <div className="text-sm text-gray-500">25% completo</div>
                    </div>
                    <div className="rounded-lg bg-gray-300 w-full h-2"></div>

                    <p className="font-semibold text-sm mt-5">
                        Quantos dados são gerados no mundo todos os dias (em média)?*
                    </p>
                    <div>
                        <ul className="flex gap-3 flex-col text-xs mt-5">
                            <li className="flex gap-2 items-start">
                                A) <input type="checkbox" /> O equivalente a 1 milhão de filmes em HD
                            </li>
                            <li className="flex gap-2 items-start">
                                B) <input type="checkbox" /> O equivalente a 300 milhões de filmes em HD
                            </li>
                            <li className="flex gap-2 items-start">
                                C) <input type="checkbox" /> O equivalente a 1 bilhão de filmes em HD
                            </li>
                            <li className="flex gap-2 items-start">
                                D) <input type="checkbox" /> Nenhum, os dados somem no ar
                            </li>
                        </ul>
                    </div>
                </div> */}


                {/* <div className="mt-2 step2">
                    <div className="flex justify-between items-center py-2">
                        <div className="font-semibold text-base text-(--orange)">
                            02 de 04
                        </div>
                        <div className="text-sm text-gray-500">50% completo</div>
                    </div>
                    <div className="rounded-lg bg-gray-300 w-full h-2"></div>

                    <p className="font-semibold text-sm mt-5">
                       O que é Big Data?*
                    </p>
                    <div>
                        <ul className="flex gap-3 flex-col text-xs mt-5">
                            <li className="flex gap-2 items-start">
                                A) <input type="checkbox" /> Um programa de TV sobre tecnologia
                            </li>
                            <li className="flex gap-2 items-start">
                                B) <input type="checkbox" /> Um grande volume de dados que precisa ser processado e analisado
                            </li>
                            <li className="flex gap-2 items-start">
                                C) <input type="checkbox" /> Um tipo de banco digital
                            </li>
                            <li className="flex gap-2 items-start">
                                D) <input type="checkbox" /> Um erro de digitação de “Big Date”
                            </li>
                        </ul>
                    </div>
                </div> */}


                {/* <div className="mt-2 step3">
                    <div className="flex justify-between items-center py-2">
                        <div className="font-semibold text-base text-(--orange)">
                            03 de 04
                        </div>
                        <div className="text-sm text-gray-500">75% completo</div>
                    </div>
                    <div className="rounded-lg bg-gray-300 w-full h-2"></div>

                    <p className="font-semibold text-sm mt-5">
                     Para que serve a Inteligência Artificial quando falamos de dados?*
                    </p>
                    <div>
                        <ul className="flex gap-3 flex-col text-xs mt-5">
                            <li className="flex gap-2 items-start">
                                A) <input type="checkbox" /> Para analisar grandes volumes de informações e gerar insights
                            </li>
                            <li className="flex gap-2 items-start">
                                B) <input type="checkbox" /> Para criar memes automáticos
                            </li>
                            <li className="flex gap-2 items-start">
                                C) <input type="checkbox" /> Para enviar spam
                            </li>
                            <li className="flex gap-2 items-start">
                                D) <input type="checkbox" /> Para prever o futuro com magia
                            </li>
                        </ul>
                    </div>
                </div> */}

                <div className="mt-2 step4">
                    <div className="flex justify-between items-center py-2">
                        <div className="font-semibold text-base text-(--orange)">
                            04 de 04
                        </div>
                        <div className="text-sm text-gray-500">100% completo</div>
                    </div>
                    <div className="rounded-lg bg-gray-300 w-full h-2"></div>

                    <p className="font-semibold text-sm mt-5">
                        Qual dessas frases representa uma boa cultura de dados em uma empresa?*
                    </p>
                    <div>
                        <ul className="flex gap-3 flex-col text-xs mt-5">
                            <li className="flex gap-2 items-start">
                                A) <input type="checkbox" /> “Decidimos com base no que achamos.”
                            </li>
                            <li className="flex gap-2 items-start">
                                B) <input type="checkbox" /> “Decidimos com base no que os dados mostram.”
                            </li>
                            <li className="flex gap-2 items-start">
                                C) <input type="checkbox" /> “Não precisamos de números, só de sorte.”
                            </li>
                            <li className="flex gap-2 items-start">
                                D) <input type="checkbox" /> “Vamos ver o que dá.”
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="flex justify-between items-center mt-10 gap-5">
                <div className="w-full"><ButtonBack onClick={() => router.back()} /></div>
                <div className="w-full text-xs"><ButtonNext>Próxima</ButtonNext></div>
            </div>


        </div>
    )
}