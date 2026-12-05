import { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects(props: { sourceId: string }) {
    const [message, setMessage] = useState(-1);

    useEffect(() => {
        setMessage(-1);

        const handleStatusChange = (payload: number) => {
            setMessage(payload);
        };

        subscribe(props.sourceId, handleStatusChange);

        return () => {
            unsubscribe(props.sourceId, handleStatusChange);
        };
    }, [props.sourceId]);

    return (
        <div>
            {props.sourceId}: {message}
        </div>
    );
}
