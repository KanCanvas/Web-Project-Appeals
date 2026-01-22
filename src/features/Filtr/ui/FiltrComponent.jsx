import React, { useEffect, useState } from "react";
import { Card, CardContent, CardActions, Button, Typography } from '@mui/material';
import { apiDataJson } from "../api/apiDataJson";


export const FiltrComponent = ({ onClose }) => {
    
    // Запрос к API data.json    
    const fetchapiDataJson = apiDataJson;

    const [dataJson, setDataJson] = useState([]);
    const [dataJsonSolved, setDataJsonSolved] = useState([]);
    const [dataJsonReject, setDataJsonReject] = useState([]);

    useEffect(() => {
        const funcFiltrJobs = () => {
            const dataFiltr = dataJson.filter(item => item.status === "В работе");

            localStorage.setItem("status", JSON.stringify(dataFiltr));
        }
        funcFiltrJobs()
    }, [dataJson]);

    useEffect(() => {
        const funcFiltrJobs = () => {
            const dataFiltr = dataJsonSolved.filter(item => item.status === "Решено");

            localStorage.setItem("status", JSON.stringify(dataFiltr));
        }
        funcFiltrJobs()
    }, [dataJsonSolved]);

    useEffect(() => {
        const funcFiltrJobs = () => {
            const dataFiltr = dataJsonReject.filter(item => item.status === "Отклонено");

            localStorage.setItem("status", JSON.stringify(dataFiltr));
        }
        funcFiltrJobs()
    }, [dataJsonReject]);
    return (
        <div>
            <Card sx={{ maxWidth: 400 }}>
                <CardContent>
                    <Typography color="text.secondary">Статус:</Typography>
                    <Typography>В работе Решено Отклонено</Typography>
                </CardContent>

                <CardActions sx={{ justifyContent: 'space-between' }}>
                    <Button onClick={async () => { await fetchapiDataJson(setDataJson); onClose(true) }} size="small">В работе</Button>
                    <Button onClick={async () => { await fetchapiDataJson(setDataJsonSolved); onClose(false) }} size="small">Решено</Button>
                    <Button onClick={async () => { await fetchapiDataJson(setDataJsonReject); onClose('true') }} size="small" color="error">Отклонено</Button>
                </CardActions>
            </Card>
        </div>
    )
}