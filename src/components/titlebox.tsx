export default function TitleBox({text}: {text: string}) {
    return <>
        <div style = {{fontSize: "22px",paddingLeft: "10px", paddingRight: "10px", outlineOffset: "-5px", alignSelf: "flex-start", outlineWidth: "1px", outlineStyle: "solid", height: "auto", outlineColor: "yellow", fontFamily: "MS Gothic"}}>
            <p style={{margin: "5px"}}><b>{text}</b></p>
        </div>

    </>
}