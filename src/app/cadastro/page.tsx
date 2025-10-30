"use client";

import { useRouter } from "next/navigation";
import ButtonBack from "../components/ButtonBack";
import ButtonNext from "../components/ButtonNext";
import { useState } from "react";
import etapa from "@/../public/1-de-2.png"
import Image from "next/image";
import { Input } from "@headlessui/react";

interface CadastroData {
  nome: string;
  email: string;
  empresa: boolean;
  nome_empresa: string;
  comunicacao: string;
  termos: string;
}

export default function CadastroPage() {
    const router = useRouter();
    const [formData, setFormData] = useState<CadastroData>({
        nome: "",
        email: "",
        empresa: false,
        nome_empresa: "",
        comunicacao: "",
        termos: "",
    });

    const handleInputChange = (field: keyof CadastroData, value: string | boolean) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = () => {
        if (!formData.nome || !formData.email || !formData.comunicacao || !formData.termos || !formData.empresa) {
            alert("Por favor, preencha todos os campos obrigatórios!");
            return;
        }

        localStorage.setItem('cadastroData', JSON.stringify(formData));
        
        router.push('/perguntas');
    };

    return (
        <div>
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-(--orange) font-semibold text-lg">
                        Cadastro
                    </h2>
                    <p className="font-light text-sm text-gray-500">Dados pessoais</p>
                </div>
                <div>
                    <Image src={etapa} alt="Etapa 1 de 2" />
                </div>
            </div>
            
            <div className="bg-gray-100 rounded-xl p-3 py-5 mt-10">
                <h2 className="font-semibold">
                    Perfil
                </h2>
                <p>
                    Queremos saber um pouco mais sobre você
                </p>

                <div className="mt-6 space-y-4">
                    <div>
                        <label htmlFor="nome" className="block text-xs font-semibold text-gray-900 mb-1">
                            Nome completo*
                        </label>
                        <Input
                            placeholder="Insira seu nome"
                            type="text"
                            id="nome"
                            name="nome"
                            required
                            value={formData.nome}
                            onChange={(e) => handleInputChange('nome', e.target.value)}
                            className="w-full px-3 text-sm py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-gray-900 mb-1">
                            E-mail*
                        </label>
                        <Input
                            placeholder="seunome@email.com"
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            className="w-full px-3 text-sm py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                    </div>
                    <div>
                        <div className="block text-xs font-semibold text-gray-900 mb-1">
                            Você faz parte de uma empresa?
                        </div>
                        <div className="flex items-center gap-1">
                            <Input
                                type="checkbox"
                                id="empresa_sim"
                                name="empresa"
                                value="sim"
                                checked={formData.empresa === true}
                                onChange={() => handleInputChange('empresa', true)}
                                className="bg-white mt-0.5 accent-(--orange) rounded-sm appearance-none min-w-4 min-h-4 border checked:bg-(--orange) checked:border-(--orange) relative checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:absolute checked:after:top-0 checked:after:left-0.5"
                            />
                            <span className="text-xs">Sim</span>

                            <Input
                                type="checkbox"
                                id="empresa_nao"
                                name="empresa"
                                value="nao"
                                checked={formData.empresa === false}
                                onChange={() => handleInputChange('empresa', false)}
                                className="ml-3 bg-white mt-0.5 accent-(--orange) rounded-sm appearance-none min-w-4 min-h-4 border checked:bg-(--orange) checked:border-(--orange) relative checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:absolute checked:after:top-0 checked:after:left-0.5"
                            />
                            <span className="text-xs">Não</span>
                        </div>
                    </div>

                    {formData.empresa && (
                        <div>
                            <label htmlFor="nome_empresa" className="block text-xs font-semibold text-gray-900 mb-1">
                                Qual a sua empresa?
                            </label>
                            <Input
                                placeholder="Insira o nome da sua empresa"
                                type="text"
                                id="nome_empresa"
                                name="nome_empresa"
                                value={formData.nome_empresa}
                                onChange={(e) => handleInputChange('nome_empresa', e.target.value)}
                                className="w-full px-3 text-sm py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                            />
                        </div>
                    )}
                </div>
            </div>

            <div className="mt-5">
                <div className="block text-xs font-semibold text-gray-900 mb-1">
                  Li e concordo com os Termos de Uso e a Política de Privacidade*
                </div>
                <div className="flex items-center gap-1">
                    <Input
                        type="radio"
                        id="termos"
                        name="termos"
                        value="sim"
                        checked={formData.termos === "sim"}
                        onChange={() => handleInputChange('termos', "sim")}
                        className="bg-white mt-0.5 accent-(--orange) rounded-sm appearance-none min-w-4 min-h-4 border checked:bg-(--orange) checked:border-(--orange) relative checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:absolute checked:after:top-0 checked:after:left-0.5"
                    />
                    <span className="text-xs">Sim</span>

                    <Input
                        type="radio"
                        id="termos"
                        name="termos"
                        value="nao"
                        checked={formData.termos === "nao"}
                        onChange={() => handleInputChange('termos', "nao")}
                        className="ml-3 bg-white mt-0.5 accent-(--orange) rounded-sm appearance-none min-w-4 min-h-4 border checked:bg-(--orange) checked:border-(--orange) relative checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:absolute checked:after:top-0 checked:after:left-0.5"
                    />
                    <span className="text-xs">Não</span>
                </div>
            </div>


             <div className="mt-5">
                <div className="block text-xs font-semibold text-gray-900 mb-1">
                    Aceita receber comunicações*
                </div>
                <div className="flex items-center gap-1">
                    <Input
                        type="radio"
                        id="comunicacao_sim"
                        name="comunicacao"
                        value="sim"
                        checked={formData.comunicacao === "sim"}
                        onChange={() => handleInputChange('comunicacao', "sim")}
                        className="bg-white mt-0.5 accent-(--orange) rounded-sm appearance-none min-w-4 min-h-4 border checked:bg-(--orange) checked:border-(--orange) relative checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:absolute checked:after:top-0 checked:after:left-0.5"
                    />
                    <span className="text-xs">Sim</span>

                    <Input
                        type="radio"
                        id="comunicacao_nao"
                        name="comunicacao"
                        value="nao"
                        checked={formData.comunicacao === "nao"}
                        onChange={() => handleInputChange('comunicacao', "nao")}
                        className="ml-3 bg-white mt-0.5 accent-(--orange) rounded-sm appearance-none min-w-4 min-h-4 border checked:bg-(--orange) checked:border-(--orange) relative checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:absolute checked:after:top-0 checked:after:left-0.5"
                    />
                    <span className="text-xs">Não</span>
                </div>
            </div>

            <div className="flex justify-between items-center mt-10 gap-5">
                <div className="w-full">
                    <ButtonBack onClick={() => router.back()} />
                </div>
                <div className="w-full text-xs">
                    <ButtonNext onClick={handleSubmit}>
                        Seguir
                    </ButtonNext>
                </div>
            </div>

            <div className="flex gap-2 items-center justify-center mt-10">
                <div>
                    <p className="text-xs font-semibold">Acessar politicas de privacidade</p>
                </div>
                <div>
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1.50646 14.1667C1.08549 14.1667 0.729167 14.0208 0.4375 13.7292C0.145833 13.4375 0 13.0812 0 12.6602V1.50646C0 1.08549 0.145833 0.729167 0.4375 0.4375C0.729167 0.145833 1.08549 0 1.50646 0H6.76271V1.25H1.50646C1.44229 1.25 1.38354 1.27674 1.33021 1.33021C1.27674 1.38354 1.25 1.44229 1.25 1.50646V12.6602C1.25 12.7244 1.27674 12.7831 1.33021 12.8365C1.38354 12.8899 1.44229 12.9167 1.50646 12.9167H12.6602C12.7244 12.9167 12.7831 12.8899 12.8365 12.8365C12.8899 12.7831 12.9167 12.7244 12.9167 12.6602V7.40396H14.1667V12.6602C14.1667 13.0812 14.0208 13.4375 13.7292 13.7292C13.4375 14.0208 13.0812 14.1667 12.6602 14.1667H1.50646ZM5.18271 9.86208L4.30458 8.98396L12.0385 1.25H8.75V0H14.1667V5.41667H12.9167V2.12813L5.18271 9.86208Z" fill="#1C1B1F" />
                    </svg>
                </div>
            </div>
        </div>
    )
}