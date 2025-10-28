"use client";

import Image from 'next/image';
import picto from '@/../public/pictograma.svg';
import ButtonNext from '../components/ButtonNext';
import { useRouter } from 'next/navigation';

export default function HomePage() {

    const router = useRouter();

    return (
            <div>
                <h2 className="font-semibold mb-2">
                    O quanto você conhece a Stalse?
                </h2>
                <p>
                    Listamos alguns motivos pelos quais você deve participar do nosso quiz:
                </p>

                <ul className="flex gap-5 flex-col mt-5 text-sm">
                    <li className="flex gap-2 items-center">
                        <div>
                            <Image src={picto} alt="Ícone de relógio" width={20} />
                        </div>
                        <div>
                            Resultado em 2 minutos
                        </div>
                    </li>
                    <li className="flex gap-2 items-center">
                        <div>
                            <Image src={picto} alt="Ícone de relógio" width={20} />
                        </div>
                        <div>
                            Terá acesso a recomendações práticas
                        </div>
                    </li>
                    <li className="flex gap-2 items-center">
                        <div>
                            <Image src={picto} alt="Ícone de relógio" width={20} />
                        </div>
                        <div>
                            Possibilidade de ganhar uma consultoria
                        </div>
                    </li>
                </ul>
                <div className="mt-10 text-base">
                    <ButtonNext onClick={() => router.push('/cadastro')}>Começar</ButtonNext>
                </div>
            </div>
    )
}