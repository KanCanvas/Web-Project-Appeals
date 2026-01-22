import { useEffect, useState } from 'react';
import './Home.css';
import { DataGrid } from "@mui/x-data-grid"
import TextField from '@mui/material/TextField';
import { Modal, Box, Typography, Button, List, ListItem, ListItemText } from "@mui/material";
import { FiltrComponent } from '../features/Filtr/ui/FiltrComponent';
import { YandexMapsComponent } from '../features/YandexMaps/ui/YandexMapsComponent';


export const Home = () => {

    // Состояние для компонента TextField пропса value
    const [search, setSearch] = useState("");

    // Триггер на обновление таблицы по фильтру
    const [trigger, setTrigger] = useState();

    // Состояние таблицы
    const [stateData, setStateData] = useState([]);

    // состояние openTable true/false для таблицы скрытие и показа 
    const [openTable, setOpenTable] = useState(false);

    // показ окно с фильтром
    const [openFiltr, setOpenFiltr] = useState(false);

    const [stateCoordinates, setStateCoordinates] = useState(null);

    const [openMaps, setOpenMaps] = useState(false);

    const [stateTableModal, setStateTableModal] = useState(null);

    // функции скрытие и закрытие таблицы компонента DataGrid
    const funcOpenTable = () => {
        setOpenTable(true);
    }
    const funcCloseTable = () => {
        setOpenTable(false);
    }

    // Настройки таблицы: DataGrid компонента
    const columns = [
        { field: 'id', headerName: 'ID', width: 90 },
        { field: 'category', headerName: 'Категория', width: 150 },
        { field: 'address', headerName: 'Адрес', width: 150 },
        { field: 'status', headerName: 'Статус', width: 150 },
        { field: 'created_at', headerName: 'Дата регистрации', width: 150 },
    ];

    useEffect(() => {
        if (openTable === true) {
            (async () => {
                try {
                    const response = await fetch('/data.json')
                    const data = await response.json();
                    if (data) {
                        setStateData(data);
                    }
                } catch (err) {
                    console.log("Error:", err);
                }
            })()
        }
    }, [openTable]);

    // Эффект тригера для фильтрации по статусу
    useEffect(() => {
        const data = localStorage.getItem('status')
        if (data) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setStateData(JSON.parse(data))
        }
    }, [trigger]);

    // Фильтр по категории и адресу
    const filteredData = stateData.filter(item =>
        item.category.toLowerCase().includes(search.toLowerCase()) ||
        item.address.toLowerCase().includes(search.toLowerCase())
    );

    useEffect(() => {
        localStorage.setItem('coordinates', JSON.stringify(stateCoordinates));
    }, [stateCoordinates]);

    return (
        <div className="home-container">
            {/* Header */}
            <header className="home-header">
                <div className="header-content">
                    {/* Logo */}
                    <div className="logo-section">
                        <div className="logo-icon">
                            📄
                        </div>
                        <div className="logo-text">
                            <h1>IncSystem</h1>
                            <p>Система входящих обращении</p>
                        </div>
                    </div>

                    {/* Auth Buttons */}
                    <div className="auth-buttons">
                        <button onClick={() => { setOpenFiltr(true) }} className='btn-login'>Фильтр</button>
                        <TextField
                            label="Поиск по адерсу или категории"
                            variant="outlined"
                            onChange={(e) => setSearch(e.target.value)}
                        >
                        </TextField>
                        {openTable ?
                            <button
                                onClick={() => { funcCloseTable() }}
                                className="btn-login"
                            >
                                Скрыть обращения
                            </button> :
                            <button
                                onClick={() => { funcOpenTable() }}
                                className="btn-login"
                            >
                                Обращении
                            </button>}
                        <button
                            onClick={() => { }}
                            className="btn-register"
                        >
                            👤 Мой аккаунт
                        </button>
                    </div>
                </div>
            </header>
            <div style={{
                height: 400,
                width: '100%',
                display: 'flex',
                justifyContent: 'center',
                marginTop: 15
            }}>
                {openTable ?
                    <div style={{ width: 1200 }}>
                        <DataGrid
                            rows={filteredData}
                            columns={columns}
                            pageSizeOptions={[5, 10]}
                            checkboxSelection
                            onRowClick={(params) => {
                                const row = params.row;
                                setStateCoordinates({
                                    latitude: row.latitude,
                                    longitude: row.longitude
                                });
                                setOpenMaps(true);
                                setStateTableModal(row);
                            }}
                        />
                        <Modal open={openMaps} onClose={() => setOpenMaps(false)}>
                            <Box
                                sx={{
                                    position: "absolute",
                                    top: "50%",
                                    left: "50%",
                                    transform: "translate(-50%, -50%)",
                                    width: 1000,
                                    height: 600,
                                    boxShadow: 24,
                                    borderRadius: 2,
                                    display: "flex",
                                    overflow: "hidden"
                                }}
                            >
                                {/* Левая половина - карта */}
                                <Box
                                    sx={{
                                        flex: 1,
                                        backgroundColor: "white",
                                        position: "relative"
                                    }}
                                >
                                    {openMaps && (
                                        <Box sx={{ width: "100%", height: "100%", p: 2 }}>
                                            <YandexMapsComponent />
                                        </Box>
                                    )}
                                </Box>

                                {/* Правая половина - данные */}
                                <Box
                                    sx={{
                                        flex: 1,
                                        backgroundColor: "#f0f0f0", // сплошной светлый фон
                                        p: 3,
                                        color: "black",
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "space-between"
                                    }}
                                >
                                    <div>
                                        <Typography variant="h6" sx={{ mb: 2 }}>
                                            Подробные данные
                                        </Typography>

                                        <List sx={{ pl: 2 }}>
                                            <ListItem>
                                                <ListItemText primary={`ID: ${stateTableModal?.id}`} />
                                            </ListItem>
                                            <ListItem>
                                                <ListItemText primary={`Категория: ${stateTableModal?.category}`} />
                                            </ListItem>
                                            <ListItem>
                                                <ListItemText primary={`Адрес: ${stateTableModal?.address}`} />
                                            </ListItem>
                                            <ListItem>
                                                <ListItemText primary={`Статус: ${stateTableModal?.status}`} />
                                            </ListItem>
                                            <ListItem>
                                                <ListItemText primary={`Дата: ${stateTableModal?.created_at}`} />
                                            </ListItem>
                                        </List>
                                    </div>

                                    <Button sx={{ mt: 2 }} onClick={() => setOpenMaps(false)}>
                                        Закрыть
                                    </Button>
                                </Box>
                            </Box>
                        </Modal>

                    </div> : null}
                <div>
                    {openFiltr ? <FiltrComponent onClose={setTrigger}></FiltrComponent> : null}
                </div>
            </div>
        </div>
    )
}