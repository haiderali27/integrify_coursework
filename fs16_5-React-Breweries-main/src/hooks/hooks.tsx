import axios, {AxiosError} from "axios"
import {useEffect, useState} from "react"
import { Brewery } from "../interfaces/Brewery";

export const useFetchBreweries = ()=>{
    const [breweries, setBreweries] = useState<Brewery[]>([]);
    const [loading, setLoading] = useState(false)
    const fetchBreweries = async () => {

        try{
        setLoading(true)
            const response = await axios.get<Brewery[]>(
                "https://api.openbrewerydb.org/v1/breweries"
            );
            setBreweries(response.data)
        }catch (e) {
            const error = e as AxiosError
            console.log('Axios error:', error.response?.status, error.message)
          }finally{
            setLoading(false)
          }
    }
    useEffect(() => {
        fetchBreweries();
      }, []);
      return { breweries, loading};

}

export const useFetchBrewery= (id:string)=>{
    const [brewery, setBrewery] = useState<Brewery>();
    let url:string =  "https://api.openbrewerydb.org/v1/breweries/"+id;
    const [loading, setLoading] = useState(false)
    const fetchBrewery = async () => {
        try{
            setLoading(true)
            const response = await axios.get<Brewery>(
                url
            );
            setBrewery(response.data)
        }catch (e) {
            const error = e as AxiosError
            console.log('Axios error:', error.response?.status, error.message)
          }finally{
            setLoading(false)
          }
    }
    useEffect(() => {
        fetchBrewery();
      });
      return { brewery, loading};

}


export const useSearchFetchBreweries = (input: string)=>{
    const [breweries, setBreweries] = useState<Brewery[]>([]);
    const [loading, setLoading] = useState(false)
    const fetchBreweries = async () => {

        try{
        setLoading(true)
            const response = await axios.get<Brewery[]>(
                "https://api.openbrewerydb.org/v1/breweries/search?query="+input
            );
            setBreweries(response.data)
        }catch (e) {
            const error = e as AxiosError
            console.log('Axios error:', error.response?.status, error.message)
          }finally{
            setLoading(false)
          }
    }
    useEffect(() => {
        fetchBreweries();
      });
      return { breweries, loading};

}