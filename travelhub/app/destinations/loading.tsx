export default function Loading() {
    return (
        <div className="flex min-h-[300px] flex-col items-center justify-center gap-4" role="status">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-slate-200 border-t-cyan-800 motin-reduce:animate-none" aria-hidden="true"></div>
            <p>Cargando destinos...</p>
        </div>
    );
}