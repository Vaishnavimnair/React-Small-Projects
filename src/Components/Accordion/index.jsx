import { useState } from "react";
import data from "./Data";
import "./styles.css";


export default function Accordion() {
    const [selected, setSelected] = useState(null);
    const [enableMultipleSelection, setEnableMultipleSelection] = useState(false);
    const [multiple, setMultiple] = useState([]);
    function handleSingleSelection(getCurrentId) {
        setSelected(getCurrentId == selected ? null : getCurrentId);
        console.log(getCurrentId);
    }
    function handleMultipleSelection(getCurrentId) {
        let cpymultiple = [...multiple];
        const findIndexOfCurrentId = cpymultiple.indexOf(getCurrentId);

        if (findIndexOfCurrentId == -1)
            cpymultiple.push(getCurrentId);
        else
            cpymultiple.splice(findIndexOfCurrentId, 1);
        setMultiple(cpymultiple);
    }
    return (
        <div className="acc-wrapper">
            <button onClick={()=>setEnableMultipleSelection(!enableMultipleSelection)}>Enable multiple selection</button>
            <div className="accordion">
                {data && data.length > 0 ? (
                    data.map((dataItem) =>(
                        <div className="item">
                            <div onClick={
                                enableMultipleSelection
                                   ?  () => handleMultipleSelection(dataItem.id) 
                                   : () => handleSingleSelection(dataItem.id)
                                }
                                className="title">
                            <h3>{dataItem.question}</h3>
                                <span>+</span>
                            </div>
                            {
                                enableMultipleSelection 
                                    ? multiple.indexOf(dataItem.id) != -1 && <div className="acc-content">{dataItem.answer}</div>
                                    : selected == dataItem.id && <div className="acc-content">{ dataItem.answer}</div>
                            }
                            {/* {
                                selected == dataItem.id ? <div className="content">
                                    <h3>{dataItem.answer}</h3>
                                </div> : null
                            } */}
                       
                    </div>)))
                    : <div>No content</div>
                }
            </div>
        </div>
    )
}