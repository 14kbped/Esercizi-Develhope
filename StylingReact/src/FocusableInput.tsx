import { useRef } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

export function FocusableInput() {
    const inputRef = useRef<HTMLInputElement>(null);

    return (
    <>
        <Form.Control
        ref={inputRef}
        type="text"
        placeholder="Scrivi qualcosa..."
        />
        <Button
        variant="primary"
        onClick={() => inputRef.current?.focus()}
        >
        Invia
        </Button>
    </>
    );
}