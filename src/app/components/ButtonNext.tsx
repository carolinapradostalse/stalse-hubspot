import { Button } from "@headlessui/react";

export default function ButtonNext({children, onClick}: {children: React.ReactNode, onClick?: () => void}) {
    return(
        <Button onClick={onClick} className="bg-(--orange) border-(--orange) flex justify-center gap-2 border text-white rounded-sm p-2 w-full cursor-pointer font-semibold ">{children}</Button>
    )
}