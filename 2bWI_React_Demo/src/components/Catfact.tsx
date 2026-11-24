import React, { useEffectEvent } from "react";
import { useEffect, useState } from "react";
import styles from "./Catfact.module.css";

type Props = {};

export default function Weather({}: Props) {

    const [catfact, setCatfact] = useState([])

    useEffect(() => {
        fetch("https://catfact.ninja/fact")
            .then((response) => response.json())
            .then((data) => {
                setCatfact(data.fact);
            });
    }, []);
    return (
        <div className="bg-green-100 max-w-100">
            {catfact}
        </div>

    )
}
