import React, { useCallback, useState,useEffect } from 'react'

function useApi(url,options = {},immediate = false) {
    const [loading,setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [data,setData] = useState([]);

    const fetchData = useCallback(
        async(customOptions = {})=>{
            setLoading(true);
            try {
                console.log("option",url,options,customOptions)
                const res = await fetch(url,{...options,...customOptions});
                if (!res.ok) throw new Error(`Error: ${res.status}`);
                const json = await res.json();
                setData(json);
                setError(null);
            } catch (error) {
                setError(error.message);
            }
            finally{
                setLoading(false);
            }
        },[url,options]);

        useEffect(() => {
          if (immediate == true) fetchData();
        }, [fetchData,immediate])
        const Get = useCallback((body)=>{
            fetchData({
                method:"GET",
                body:JSON.stringify(body),
                headers:{"Content-Type":"application/json"}
            })
        },[fetchData])
        const Post = useCallback((body)=>{
            console.log("body",body)
            fetchData({
                method:"POST",
                body:JSON.stringify(body),
                
            })
        },[fetchData])
         const Put = useCallback((body)=>{
            fetchData({
                method:"PUT",
                body:JSON.stringify(body),
                headers:{"Content-Type":"application/json"}
            })
        },[fetchData])
         const Delete = useCallback((body)=>{
            fetchData({
                method:"DELETE",
                body:JSON.stringify(body),
                headers:{"Content-Type":"application/json"}
            })
        },[fetchData])
  return {data,loading,error,fetchData,Get,Put,Post,Delete}
}

export default useApi