interface TProps {
    children: string;
    params?: Record<string, string | number>;
}

export default function T({ children, params }: TProps) {
    let text = children;

    if (params) {
        Object.entries(params).forEach(([key, value]) => {
            text = text.replace(`{${key}}`, String(value));
        });
    }

    return <>{text}</>;
}
