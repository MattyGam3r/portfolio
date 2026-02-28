import type TextBoxInfo from "../types/text.ts";
import {useEffect, useState} from "react";
import blinking_square from "../assets/blinking_square.gif";
import restart_square from "../assets/restart_boxy_blinking.gif";
import TitleBox from "./titlebox.tsx";


export default function TextBox({text, title}: {text: TextBoxInfo, title?: string}) {
    const [curText, setCurText] = useState<string>("");
    const [idx, setIdx] = useState<number>(0);
    const [page, setPage] = useState<number>(0);
    useEffect(() => {
        if (idx >= text.text[page].length) {
            return;
        }
        const intervalId = setInterval(() => {
            // console.log("I am running!");
            // console.log("Size is " + text.text.length);

            setCurText(curText + text.text[page][idx]);
            setIdx(idx + 1);

        }, 30)

        return () => clearInterval(intervalId);
    }, [curText, page, idx]);

    function nextPage() {
            if (idx < text.text[page].length) {
                setCurText(text.text[page]);
                setIdx(text.text[page].length);
            } else {
                setPage((page + 1) % text.text.length);
                setCurText("");
                setIdx(0);
            }

    }


    return (
        <div style={{  width: "400px", display: "flex", height: "auto", flexDirection: "column", padding: "5px", textAlign: "center"}}>
            {title != undefined && <TitleBox text={title!} />}
            <div onClick={ text.text.length === 1 ? undefined : nextPage} style = {{ minHeight: "150px", backgroundColor: "#C1E5FC1F", flexGrow: 1, outlineWidth: "1px", outlineStyle: "solid", height: "auto", outlineColor: "yellow", fontFamily: "MS Gothic", outlineOffset: "-5px"}}>
                <p style = {{userSelect: "none", padding: "5px", fontSize: "22px"}}>{curText} {(text.blink && idx === text.text[page].length) && <img alt = "A blinking square" src={page === text.text.length - 1 ? restart_square : blinking_square} style={{height: "14px"}}/>}</p> {/* This is where we store the main text in our textbox */}
            </div>
        </div>
    );
}