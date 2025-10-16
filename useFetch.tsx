import { useEffect, useState } from "react";

function useFetch<T>(url: string){
    const [data, setData] = useState<T | null>(null);
    const [loading,setLoading] = useState<boolean>(true);
    const [error,setError] = useState<string | null>(null);


    useEffect(() => {
        const fetchData = async () => {
            try{
                setLoading(true);//data fetch hora hai then UI ma kaam chlra
                const response  = await fetch(url);//fetch function sa API call liya jara then
                //url network request bajta hai aur uska response onject return karta hai
                //then awat ka mtlb  jab tak response nhi aataagli line execute nhi hogi
                if (!response.ok) throw new Error("Network response was not ok");//agar response 
                //thik nhii hai (jaise 404,500 error), to error throw karo//.ok (ak boolean hota hai)- //(throw new 
                // error catch block ma control kara)
                const json = await response.json();//response ka json format convert karo
                setData(json);//jo data mila ussa reat ma stor kara
            }catch (err: any){//मतलब: अगर try block में कोई भी error आता है (जैसे network fail हो जाए, या response ठीक न हो), तो ये block execute होता है।

//err: any: इसका मतलब है कि जो भी error आएगा, उसे err नाम के variable में पकड़ लिया जाएगा।
                setError(err.message);//setError(err.message);:

//ये error का message state में save करता है।
            }finally{
                setLoading(false);// ya block hamehs chelaga
            }
        };
        fetchData();
    }, [url]);
return [data, loading, error];
}

export default useFetch;