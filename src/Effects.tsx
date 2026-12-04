import { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

type EffectsProps = { sourceId: string };

export function Effects({ sourceId }: EffectsProps) {
    return <SourceMessage key={sourceId} sourceId={sourceId} />;
}

function SourceMessage({ sourceId }: EffectsProps) {
    const [message, setMessage] = useState(-1);

    useEffect(() => {
        subscribe(sourceId, setMessage);
        return () => unsubscribe(sourceId, setMessage);
    }, [sourceId]);

    return <div>{sourceId}: {message}</div>;
}
