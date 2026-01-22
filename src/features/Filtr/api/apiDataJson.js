

export const apiDataJson = async (setState) => {
    try{
        const res = await fetch('/data.json');
        const data = await res.json();
        if(data){
            setState(data)
            return data;
        }
    }catch(err){
        console.error("Error:", err);
    }
}