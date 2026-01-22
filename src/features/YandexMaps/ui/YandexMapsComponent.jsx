import { useEffect } from "react";


export const YandexMapsComponent = () => {

    useEffect(() => {
        // Если скрипт уже загружен, просто инициализируем карту
        if (window.ymaps) {
            initMap();
            return;
        }

        // Создаём тег <script> для загрузки API
        const script = document.createElement("script");
        script.src = "https://api-maps.yandex.ru/2.1/?apikey=5691edda-8b91-4af7-a9f7-5c772608e728&lang=ru_RU";
        script.async = true;
        script.onload = initMap;

        document.body.appendChild(script);

        // Функция инициализации карты
        function initMap() {
            const coordinates = localStorage.getItem('coordinates');
            if(coordinates){
                window.ymaps.ready(() => {
                const map = new window.ymaps.Map("map", {
                    center: [JSON.parse(coordinates)?.latitude, JSON.parse(coordinates)?.longitude], // Алматы
                    zoom: 12,
                });

                // Добавим маркер
                const placemark = new window.ymaps.Placemark(
                    [JSON.parse(coordinates)?.latitude, JSON.parse(coordinates)?.longitude],
                    { balloonContent: "Я здесь" }
                );

                map.geoObjects.add(placemark);
            });
            }
        }
    }, []);

    return (
        <div>
            <div
                id="map"
                style={{ width: 450, height: 570, border: "1px solid #ccc" }}
            />
        </div>
    )
}