interface Props {
    title: string;
    value: string | number;
    icon?: React.ReactNode; // Opcional, por si queremos iconos luego
    color?: string; // Para diferenciar alertas
}

export default function StatCard({ title, value, color = "bg-white" }: Props) {
    return (
        <div className={`${color} overflow-hidden rounded-lg shadow-md p-5`}>
            <dt className="truncate text-sm font-medium text-gray-500 uppercase">
                {title}
            </dt>
            <dd className="mt-2 text-3xl font-semibold text-gray-900 tracking-tight">
                {value}
            </dd>
        </div>
    );
}