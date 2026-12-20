export function DecisionsCard() {
    return (
        <div className="border p-6 rounded-2xl bg-card flex flex-col gap-2 items-start">
            <span className="text-primary text-sm font-mono font-medium">Security</span>
            <h3 className="text-lg font-semibold tracking-tight">Encrypted httpOnly sesion</h3>
            <p className="text-muted-foreground">Order ids live on the server in an encrypted cookie, never in the browser</p>
        </div>
    )
}