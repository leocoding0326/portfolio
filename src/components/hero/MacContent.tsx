const lines = [
  { command: "whoami", output: "Leo, full-stack developer" },
  { command: "cat stack.txt", output: "Next.js, TypeScript, Postgres" },
  { command: "ls work/", output: "fdf-go    ont-dashboard   menu    home-server"},
  { command: "cat location.txt", output: 'Iowa, open to remote' }
];

export function MacContent() {
    return (
        <div className="space-y-8">   
                { lines.map((line) =>(
                <div key={line.command} className="space-y-2">
                    <p><span className="text-sky-300">$</span> {line.command}</p>
                    <p className="text-zinc-400 whitespace-pre-wrap">{line.output}</p>
                </div>
            ))}
        </div>
)
}