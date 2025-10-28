import { Button } from "@headlessui/react";

export default function ButtonNext({children, onClick, className}: {children: React.ReactNode, onClick?: () => void, className?: string}) {
    return(
        <Button onClick={onClick} className={`bg-(--orange) border-(--orange) flex justify-center gap-2 border text-white rounded-sm p-2 w-full cursor-pointer font-semibold ${className || ''}`}>{children}</Button>
    )
}