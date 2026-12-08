import { useState } from "react";

export function UseForm () {
    const [values, setValues] = useState ({
        username: "",
        password: ""
    });

    function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
        const {name, value} = event.target;

        setValues ({
            ...values,
            [name]: value
        })
    };

    return (
        {
            values,
            handleChange
        }
    )
};