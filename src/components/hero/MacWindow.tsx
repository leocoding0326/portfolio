import { MacButtons } from "./MacButtons";

export function MacWindow({children}: {children: React.ReactNode}){
    return (
        <div className="bg-zinc-900 dark:bg-card rounded-2xl overflow-hidden border text-zinc-100 shadow-2xl">
            <div className="flex items-center p-4 border-b border-white/10 text-zinc-400 relative">
                <MacButtons/>
                <span className="text-center absolute inset-x-0 font-mono text-xs">~/leo</span>
            </div>
            <div className="p-6 font-mono text-sm leading-6">{children}</div>
        </div>
    )
}