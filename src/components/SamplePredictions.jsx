import { useState } from "react";

const SamplePredictions = ()=> {
    const[predictions, setPredictions] = useState('');
    const[option1, setOption1] = useState('Yes')
    const[option2, setOption2] = useState('No')
    const[endDate, setEndDate] = useState('')

    const handleSubmit = (e)=> {
        e.preventDafault();

    const newPredictions = {
        predictions,
        endDate,
        options: [option1, option2],
        createdAt: new Date().toLocaleString(),
        shareLink: 'https://sharethislink',
    };

    alert("Prediction has been created:", newPredictions);

    setPredictions('');
    setOption1('');
    setOption2('');
    setEndDate('');
    };

    return(
        <div>
            <h1>Prediction Market</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Prediction</label> <br />
                    <input
                    type="text"
                    value={predictions}
                    onChange={(e) => setPredictions(e.target.value)}
                    placeholder="Enter your prediction"
                    required
                    />
                </div>

                <div>
                    <label>Option 1</label> <br />
                    <input 
                    type="text"
                    value={option1}
                    onChange={(e) => setOption1(e.target.value)}
                    />
                </div>

                <div>
                    <label>Option 2</label> <br />
                    <input 
                    type="text"
                    value={option2}
                    onChange={(e) => setOption2(e.target.value)}
                    />
                </div>
            </form>
        </div>   
    )
}

export default SamplePredictions