import { Button } from "@headlessui/react";

export default function ButtonBack({ onClick }: { onClick?: () => void }) {
    return(
        <Button  onClick={onClick} className="border rounded-sm p-2 w-full cursor-pointer font-semibold text-xs">Voltar</Button>
    )
}
